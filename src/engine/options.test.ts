import { describe, expect, it } from "vitest";
import { topOptions } from "./options";
import type { ModelPrice, WorkloadLine } from "./types";

const t = (n: 1 | 2 | 3) => ({ chat: n, classification: n, summarisation: n, code: n, rag: n, agentic: n } as const);
const A: ModelPrice = { id: "a", provider: "x", input: 10, output: 30, tiers: t(3) };
const B: ModelPrice = { id: "b", provider: "x", input: 2, output: 6, tiers: t(2) };
const C: ModelPrice = { id: "c", provider: "x", input: 0.1, output: 0.4, tiers: t(1) };
const line: WorkloadLine = { id: "l", modelId: "a", requestsPerMonth: 1000, inputTokens: 1000, outputTokens: 100, task: "chat", quality: "good_enough", prefixShare: 0, batchableShare: 0 };

describe("topOptions", () => {
  it("returns only models meeting the quality tier, cheapest first", () => {
    const o = topOptions(line, [A, B, C], 20);
    expect(o.map((x) => x.modelId)).toEqual(["b", "a"]);
  });
  it("returns at most three options", () => {
    const many = [A, B, C, { ...B, id: "d" }, { ...B, id: "e" }];
    expect(topOptions({ ...line, quality: "cheapest" }, many, 20).length).toBe(3);
  });
});
