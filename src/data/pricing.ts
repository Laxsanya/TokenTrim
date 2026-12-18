import type { ModelPrice, Tier, TaskType } from "../engine/types";

/** Same tier on every task. */
const all = (n: Tier): Record<TaskType, Tier> => ({ chat: n, classification: n, summarisation: n, code: n, rag: n, agentic: n });
/**
 * Every number below must match PRICING_SOURCES.md (official URL + date checked).
 * Tier placements are explained in MODEL_TIERS.md.
 * All six required providers are now included.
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

  // ---- OpenAI (checked 2026-12-16; short-context rates, up to 272,000 input tokens) ----
  { id: "gpt-6.3-astra", provider: "OpenAI", input: 8, output: 40, cachedInput: 0.4, batchFactor: 0.5, tiers: all(3) },
  { id: "gpt-6.2-sol", provider: "OpenAI", input: 2, output: 10, cachedInput: 0.1, batchFactor: 0.5, tiers: all(2) },
  { id: "gpt-6.1-terra", provider: "OpenAI", input: 1, output: 5, cachedInput: 0.05, batchFactor: 0.5,
    tiers: { ...all(1), classification: 2 } },
  { id: "gpt-6-luna", provider: "OpenAI", input: 0.1, output: 0.5, cachedInput: 0.01, batchFactor: 0.5, tiers: all(1) },

  // ---- Google Gemini (checked 2026-12-16; Standard tier, paid; implicit caching only on Gemini 4) ----
  { id: "gemini-4-carbon", provider: "Google", input: 4, output: 20, cachedInput: 0.2, batchFactor: 0.5, tiers: all(3) },
  { id: "gemini-4-neon", provider: "Google", input: 3, output: 15, cachedInput: 0.15, batchFactor: 0.5, tiers: all(3) },
  { id: "gemini-4-hydrogen", provider: "Google", input: 1.5, output: 7.5, cachedInput: 0.075, batchFactor: 0.5, tiers: all(2) },
  { id: "gemini-3.5-flash-lite", provider: "Google", input: 0.3, output: 2.5, cachedInput: 0.03, batchFactor: 0.5,
    tiers: { ...all(1), classification: 2 } },

  // ---- Mistral (checked 2026-12-16; Standard, USD. Small 4 and Ministral have no cached-input price) ----
  { id: "mistral-large-4", provider: "Mistral", input: 0.7, output: 2.1, cachedInput: 0.07, batchFactor: 0.5,
    tiers: { ...all(3), code: 2, agentic: 2 } },
  { id: "mistral-small-4", provider: "Mistral", input: 0.15, output: 0.6, batchFactor: 0.5,
    tiers: { ...all(1), classification: 2 } },
  { id: "ministral-3-3b", provider: "Mistral", input: 0.1, output: 0.1, batchFactor: 0.5, tiers: all(1) },

  // ---- DeepSeek (checked 2026-12-16). PEAK rates used (off-peak is half); no batch API listed; automatic caching ----
  { id: "deepseek-v4-pro", provider: "DeepSeek", input: 1.32, output: 3.96, cachedInput: 0.044, tiers: all(2) },
  { id: "deepseek-flash", provider: "DeepSeek", input: 0.3, output: 1.2, cachedInput: 0.006,
    tiers: { ...all(1), classification: 2 } },

  // ---- Open-weight models served by Groq (checked 2026-12-16). Llama is "Contact Sales" only on Groq, so GPT-OSS is used.
  // 50% off cached input; GPT-OSS is not on Groq's Batch API model list, so no batch discount. ----
  { id: "gpt-oss-120b", provider: "Groq (open-weight)", input: 0.33, output: 0.71, cachedInput: 0.165, tiers: all(2) },
  { id: "gpt-oss-20b", provider: "Groq (open-weight)", input: 0.17, output: 0.36, cachedInput: 0.085,
    tiers: { ...all(1), classification: 2 } },
];
