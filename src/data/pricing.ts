import type { ModelPrice, Tier, TaskType } from "../engine/types";

/** Same tier on every task. */
const all = (n: Tier): Record<TaskType, Tier> => ({ chat: n, classification: n, summarisation: n, code: n, rag: n, agentic: n });
/**
 * Every number below must match PRICING_SOURCES.md (official URL + date checked).
 * Tier placements are explained in MODEL_TIERS.md.
 * Providers still to add: OpenAI, Google, Mistral, DeepSeek, Llama on Groq/Together.
 */
export const MODELS: ModelPrice[] = [
  // ---- Anthropic (checked 2026-12-16) ----
  { id: "claude-fable-5-2", provider: "Anthropic", input: 8, output: 40, cachedInput: 0.2, batchFactor: 0.5, tiers: all(3) },
  { id: "claude-opus-5-5", provider: "Anthropic", input: 4, output: 20, cachedInput: 0.2, batchFactor: 0.5,
    tiers: { ...all(2), code: 3, agentic: 3 } },
  { id: "claude-sonnet-5-5", provider: "Anthropic", input: 2, output: 10, cachedInput: 0.1, batchFactor: 0.5, tiers: all(2) },
  // Haiku 5.5 prices are for prompts up to 100,000 tokens; longer prompts cost 5x (not modelled).
  { id: "claude-haiku-5-5", provider: "Anthropic", input: 0.1, output: 0.5, cachedInput: 0.01, batchFactor: 0.5,
    tiers: { ...all(1), classification: 2 } },
];
