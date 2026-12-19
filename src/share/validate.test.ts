import { describe, expect, it } from "vitest";
import { validateWorkload } from "./validate";

const line = { modelId: "m1", requestsPerMonth: 1000, inputTokens: 500, outputTokens: 100, task: "chat", quality: "good_enough", prefixShare: 0.2, batchableShare: 0 };
describe("validateWorkload", () => {
  it("accepts a valid workload and assigns ids server-side", () => {
    const r = validateWorkload({ lines: [{ ...line, id: "evil" }] }, ["m1"]);
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.lines[0].id).toBe("l0");
  });
  it("rejects unknown models", () => {
    expect(validateWorkload({ lines: [{ ...line, modelId: "nope" }] }, ["m1"]).ok).toBe(false);
  });
  it("rejects absurd numbers and too many lines", () => {
    expect(validateWorkload({ lines: [{ ...line, requestsPerMonth: 1e12 }] }, ["m1"]).ok).toBe(false);
    expect(validateWorkload({ lines: Array(9).fill(line) }, ["m1"]).ok).toBe(false);
  });
});
