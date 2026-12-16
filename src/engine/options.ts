import { cost } from "./engine";
import type { ModelPrice, Tier, WorkloadLine } from "./types";

export interface Option { modelId: string; provider: string; monthly: number; tier: Tier; tradeoff: string }
const NEED = { frontier: 3, good_enough: 2, cheapest: 1 } as const;
const NONE = { cache: false, batch: false, discount: 0 };

/** Three cheapest models (at list price, no levers) that meet the line's quality requirement. Deterministic. */
export function topOptions(line: WorkloadLine, all: ModelPrice[], currentMonthly: number): Option[] {
  const price = (m: ModelPrice) => cost(m, line.requestsPerMonth, line.inputTokens, line.outputTokens, line.prefixShare, line.batchableShare, NONE);
  return all
    .filter((m) => m.tiers[line.task] >= NEED[line.quality])
    .map((m) => ({ m, monthly: price(m) }))
    .sort((a, b) => a.monthly - b.monthly)
    .slice(0, 3)
    .map(({ m, monthly }) => {
      const tier = m.tiers[line.task];
      const base = tier === 3 ? "Frontier-tier on this task." : tier === 2 ? "Mid-tier: test on your own prompts first." : "Small model: best for simple, high-volume work.";
      const diff = currentMonthly - monthly;
      const vs = diff > 0 ? ` Saves about $${Math.round(diff).toLocaleString("en-US")}/month at list price.` : "";
      const nc = m.cachedInput === undefined ? " No prompt-cache pricing." : "";
      return { modelId: m.id, provider: m.provider, monthly, tier, tradeoff: base + vs + nc };
    });
}
