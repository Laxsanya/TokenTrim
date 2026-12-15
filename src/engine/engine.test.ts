import { describe, expect, it } from "vitest";
import { analyse, analyseLine, cost, LEVER_ORDER } from "./engine";
import type { ModelPrice, WorkloadLine } from "./types";

// FIXTURE prices (not real). Tests must not depend on live pricing data.
const t = (n: 1 | 2 | 3) => ({ chat: n, classification: n, summarisation: n, code: n, rag: n, agentic: n } as const);
const BIG: ModelPrice = { id: "big", provider: "x", input: 10, output: 30, cachedInput: 1, batchFactor: 0.5, tiers: t(3) };
const MID: ModelPrice = { id: "mid", provider: "x", input: 2, output: 6, cachedInput: 0.2, batchFactor: 0.5, tiers: t(2) };
const SMALL: ModelPrice = { id: "small", provider: "x", input: 0.1, output: 0.4, tiers: t(1) }; // no cache/batch
const ALL = [BIG, MID, SMALL];
const line = (o: Partial<WorkloadLine> = {}): WorkloadLine => ({ id: "l", modelId: "big", requestsPerMonth: 100_000,
  inputTokens: 1000, outputTokens: 200, task: "chat", quality: "good_enough", prefixShare: 0.5, batchableShare: 0.5, ...o });
const none = { cache: false, batch: false, discount: 0 };

describe("cost engine", () => {
  it("computes current cost from per-token prices", () => {
    expect(cost(BIG, 100_000, 1000, 200, 0, 0, none)).toBeCloseTo(100_000 * (1000 * 10 + 200 * 30) / 1e6);
  });
  it("downgrades to the cheapest model meeting the quality tier", () => {
    expect(analyseLine(line(), ALL).targetModelId).toBe("mid");
    expect(analyseLine(line({ quality: "cheapest" }), ALL).targetModelId).toBe("small");
  });
  it("never downgrades when quality must stay frontier", () => {
    const r = analyseLine(line({ quality: "frontier" }), ALL);
    expect(r.targetModelId).toBe("big");
    expect(r.leverSavings.downgrade).toBe(0);
    expect(r.routedShare).toBe(0);
  });
  it("does not double count: lever savings sum exactly to total savings", () => {
    const r = analyseLine(line(), ALL);
    const sum = LEVER_ORDER.reduce((s, l) => s + r.leverSavings[l], 0);
    expect(sum).toBeCloseTo(r.currentMonthly - r.optimisedMonthly, 6);
  });
  it("prices caching on the recommended model, not the replaced one", () => {
    const l = line({ quality: "cheapest", task: "agentic", batchableShare: 0 }); // no routing, no batch
    const r = analyseLine(l, ALL);
    // small has no cache pricing -> caching must save nothing even though BIG has a 90% cache discount
    expect(r.targetModelId).toBe("small");
    expect(r.leverSavings.caching).toBe(0);
  });
  it("reports efficient setups honestly instead of inventing savings", () => {
    const rep = analyse([line({ modelId: "small", requestsPerMonth: 1000, quality: "cheapest", prefixShare: 0, batchableShare: 0 })], ALL);
    expect(rep.verdict).toBe("efficient");
  });
  it("throws on unknown model ids", () => {
    expect(() => analyseLine(line({ modelId: "nope" }), ALL)).toThrow();
  });
});
