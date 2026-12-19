import type { WorkloadLine } from "../engine/types";

export type WorkloadResult = { ok: true; lines: WorkloadLine[] } | { ok: false; error: string };
const TASKS = ["chat", "classification", "summarisation", "code", "rag", "agentic"];
const QUALITIES = ["frontier", "good_enough", "cheapest"];
const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const num = (v: unknown, lo: number, hi: number): v is number => typeof v === "number" && Number.isFinite(v) && v >= lo && v <= hi;

/** Server-side validation of a workload sent by the browser. Never trust client numbers or ids. */
export function validateWorkload(raw: unknown, modelIds: string[]): WorkloadResult {
  if (!isObj(raw) || !Array.isArray(raw.lines)) return { ok: false, error: "missing lines" };
  if (raw.lines.length < 1 || raw.lines.length > 8) return { ok: false, error: "1-8 lines allowed" };
  const lines: WorkloadLine[] = [];
  for (const [i, l] of raw.lines.entries()) {
    if (!isObj(l)) return { ok: false, error: `line ${i}: not an object` };
    if (typeof l.modelId !== "string" || !modelIds.includes(l.modelId)) return { ok: false, error: `line ${i}: unknown model` };
    if (!num(l.requestsPerMonth, 0, 1e10) || !num(l.inputTokens, 0, 2e6) || !num(l.outputTokens, 0, 2e6)) return { ok: false, error: `line ${i}: bad volume` };
    if (typeof l.task !== "string" || !TASKS.includes(l.task)) return { ok: false, error: `line ${i}: bad task` };
    if (typeof l.quality !== "string" || !QUALITIES.includes(l.quality)) return { ok: false, error: `line ${i}: bad quality` };
    if (!num(l.prefixShare, 0, 1) || !num(l.batchableShare, 0, 1)) return { ok: false, error: `line ${i}: shares must be 0-1` };
    lines.push({ id: `l${i}`, modelId: l.modelId, requestsPerMonth: l.requestsPerMonth, inputTokens: l.inputTokens, outputTokens: l.outputTokens,
      task: l.task as WorkloadLine["task"], quality: l.quality as WorkloadLine["quality"], prefixShare: l.prefixShare, batchableShare: l.batchableShare });
  }
  return { ok: true, lines };
}
