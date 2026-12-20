import type { Lever, LineResult, ModelPrice, Quality, Report, TaskType, Tier, WorkloadLine } from "./types";

/** Order matters: each lever is priced on the state left by the previous one, so nothing is counted twice. */
export const LEVER_ORDER: Lever[] = ["downgrade", "routing", "caching", "batch", "committed"];
/** Meterline committed-use discount. ASSUMPTION: flat 20% off list, applied last. */
export const COMMITTED_DISCOUNT = 0.2;
/** ASSUMPTION: share of requests that are "easy" enough for a small model, by task. Defend in ARCHITECTURE.md. */
export const ROUTABLE_SHARE: Record<TaskType, number> = {
  chat: 0.4, classification: 0.7, summarisation: 0.4, code: 0.2, rag: 0.4, agentic: 0,
};
const REQUIRED_TIER: Record<Quality, Tier> = { frontier: 3, good_enough: 2, cheapest: 1 };

interface Opts { cache: boolean; batch: boolean; discount: number }

/** Monthly cost of `requests` on `m`. Pure function of its arguments. */
export function cost(m: ModelPrice, requests: number, inTok: number, outTok: number,
  prefixShare: number, batchableShare: number, o: Opts): number {
  const useCache = o.cache && m.cachedInput !== undefined;
  const inPerReq = useCache
    ? inTok * ((1 - prefixShare) * m.input + prefixShare * (m.cachedInput as number))
    : inTok * m.input;
  const base = (requests * (inPerReq + outTok * m.output)) / 1e6;
  const bf = o.batch && m.batchFactor !== undefined ? m.batchFactor : 1;
  return base * (1 - batchableShare * (1 - bf)) * (1 - o.discount);
}

const blended = (m: ModelPrice, i: number, o: number) => i * m.input + o * m.output;

export function pickTarget(line: WorkloadLine, current: ModelPrice, all: ModelPrice[]): ModelPrice {
  const need = REQUIRED_TIER[line.quality];
  const ok = all.filter((m) => m.tiers[line.task] >= need);
  const best = ok.sort((a, b) => blended(a, line.inputTokens, line.outputTokens) - blended(b, line.inputTokens, line.outputTokens))[0];
  return best && blended(best, line.inputTokens, line.outputTokens) < blended(current, line.inputTokens, line.outputTokens)
    ? best : current;
}

export function analyseLine(line: WorkloadLine, all: ModelPrice[]): LineResult {
  const current = all.find((m) => m.id === line.modelId);
  if (!current) throw new Error(`Unknown model: ${line.modelId}`);
  const { requestsPerMonth: r, inputTokens: i, outputTokens: o, prefixShare: p, batchableShare: b } = line;
  const none: Opts = { cache: false, batch: false, discount: 0 };

  const c0 = cost(current, r, i, o, p, b, none);
  const target = pickTarget(line, current, all);
  const c1 = cost(target, r, i, o, p, b, none); // 1. downgrade

  // 2. routing: easy share goes to the cheapest model usable for this task; rest stays on target
  const small = line.quality === "frontier" ? undefined
    : [...all].filter((m) => m.tiers[line.task] >= 1).sort((a, z) => blended(a, i, o) - blended(z, i, o))[0];
  const share = small && blended(small, i, o) < blended(target, i, o) ? ROUTABLE_SHARE[line.task] : 0;
  const routed = (opts: Opts) =>
    cost(target, r * (1 - share), i, o, p, b, opts) + (share > 0 && small ? cost(small, r * share, i, o, p, b, opts) : 0);
  const c2 = routed(none);
  const c3 = routed({ ...none, cache: true });                       // 3. caching (on post-downgrade/route models only)
  const c4 = routed({ cache: true, batch: true, discount: 0 });      // 4. batch
  const c5 = routed({ cache: true, batch: true, discount: COMMITTED_DISCOUNT }); // 5. committed

  const cuts = [c0, c1, c2, c3, c4, c5];
  const leverSavings = Object.fromEntries(LEVER_ORDER.map((l, k) => [l, cuts[k] - cuts[k + 1]])) as Record<Lever, number>;
  const reason = target.id !== current.id
    ? `${target.id} meets the ${line.quality.replace("_", " ")} bar for ${line.task} at a lower price.`
    : "Current model is already the cheapest that meets your quality requirement; savings come from pricing levers.";
  return { lineId: line.id, currentMonthly: c0, optimisedMonthly: c5, targetModelId: target.id,
    routedModelId: share > 0 ? small?.id : undefined, routedShare: share, leverSavings, reason };
}

export function analyse(lines: WorkloadLine[], all: ModelPrice[]): Report {
  const res = lines.map((l) => analyseLine(l, all));
  const cur = res.reduce((s, x) => s + x.currentMonthly, 0);
  const opt = res.reduce((s, x) => s + x.optimisedMonthly, 0);
  const sav = cur - opt;
  // Honest thresholds from the brief: >$1,000 -> Meterline; <$50 -> don't invent savings.
  return { lines: res, currentMonthly: cur, optimisedMonthly: opt, monthlySavings: sav, annualSavings: sav * 12,
    verdict: sav > 1000 ? "meterline" : sav < 50 ? "efficient" : "modest" };
}
