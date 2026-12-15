export type TaskType = "chat" | "classification" | "summarisation" | "code" | "rag" | "agentic";
export type Quality = "frontier" | "good_enough" | "cheapest";
/** 1 = small, 2 = mid, 3 = frontier. Placements must be justified in MODEL_TIERS.md. */
export type Tier = 1 | 2 | 3;

export interface ModelPrice {
  id: string;
  provider: string;
  /** USD per 1M tokens. Every value must appear in PRICING_SOURCES.md with an official URL. */
  input: number;
  output: number;
  /** Cache-read price per 1M input tokens; undefined = provider has no caching. */
  cachedInput?: number;
  /** Multiplier on all token prices for batch (e.g. 0.5). undefined = no batch API. */
  batchFactor?: number;
  tiers: Record<TaskType, Tier>;
}

export interface WorkloadLine {
  id: string;
  modelId: string;
  requestsPerMonth: number;
  inputTokens: number;
  outputTokens: number;
  task: TaskType;
  quality: Quality;
  /** 0..1 share of input tokens that is a repeated prefix */
  prefixShare: number;
  /** 0..1 share of requests that can wait up to 24h */
  batchableShare: number;
}

export type Lever = "downgrade" | "routing" | "caching" | "batch" | "committed";

export interface LineResult {
  lineId: string;
  currentMonthly: number;
  optimisedMonthly: number;
  targetModelId: string;
  routedModelId?: string;
  routedShare: number;
  /** Savings per lever, applied in LEVER_ORDER; they sum exactly to the total. */
  leverSavings: Record<Lever, number>;
  reason: string;
}

export interface Report {
  lines: LineResult[];
  currentMonthly: number;
  optimisedMonthly: number;
  monthlySavings: number;
  annualSavings: number;
  verdict: "meterline" | "modest" | "efficient";
}
