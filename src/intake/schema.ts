import type { Quality, TaskType } from "../engine/types";

export interface IntakeLine {
  model: string; requestsPerMonth: number; inputTokens: number; outputTokens: number;
  task: TaskType; quality: Quality; prefixShare: number; batchableShare: number; inferred: string[];
}
export type IntakeResult = { ok: true; lines: IntakeLine[] } | { ok: false; error: string };

const TASKS = ["chat", "classification", "summarisation", "code", "rag", "agentic"];
const QUALITIES = ["frontier", "good_enough", "cheapest"];
const FIELDS = ["model", "requestsPerMonth", "inputTokens", "outputTokens", "task", "quality", "prefixShare", "batchableShare"];
const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const inRange = (v: unknown, lo: number, hi: number): v is number => typeof v === "number" && Number.isFinite(v) && v >= lo && v <= hi;

export function parseModelJson(text: string): unknown {
  const clean = text.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  try { return JSON.parse(clean); } catch { return undefined; }
}

export function validateIntake(raw: unknown): IntakeResult {
  if (!isObj(raw) || !Array.isArray(raw.lines)) return { ok: false, error: "missing lines array" };
  if (raw.lines.length < 1 || raw.lines.length > 8) return { ok: false, error: "lines must have 1-8 items" };
  const out: IntakeLine[] = [];
  for (const [i, l] of raw.lines.entries()) {
    if (!isObj(l)) return { ok: false, error: `line ${i} is not an object` };
    if (typeof l.model !== "string" || l.model.length < 1 || l.model.length > 80) return { ok: false, error: `line ${i}: bad model` };
    if (!inRange(l.requestsPerMonth, 0, 1e10)) return { ok: false, error: `line ${i}: bad requestsPerMonth` };
    if (!inRange(l.inputTokens, 0, 2e6) || !inRange(l.outputTokens, 0, 2e6)) return { ok: false, error: `line ${i}: bad token counts` };
    if (typeof l.task !== "string" || !TASKS.includes(l.task)) return { ok: false, error: `line ${i}: bad task` };
    if (typeof l.quality !== "string" || !QUALITIES.includes(l.quality)) return { ok: false, error: `line ${i}: bad quality` };
    if (!inRange(l.prefixShare, 0, 1) || !inRange(l.batchableShare, 0, 1)) return { ok: false, error: `line ${i}: shares must be 0-1` };
    const inferred = Array.isArray(l.inferred) ? l.inferred.filter((f): f is string => typeof f === "string" && FIELDS.includes(f)) : [];
    out.push({ model: l.model, requestsPerMonth: l.requestsPerMonth, inputTokens: l.inputTokens, outputTokens: l.outputTokens,
      task: l.task as TaskType, quality: l.quality as Quality, prefixShare: l.prefixShare, batchableShare: l.batchableShare, inferred });
  }
  return { ok: true, lines: out };
}
