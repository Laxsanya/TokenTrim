import { describe, expect, it } from "vitest";
import { parseModelJson, validateIntake } from "./schema";

const good = { model: "gpt-x", requestsPerMonth: 40000, inputTokens: 2000, outputTokens: 300, task: "chat", quality: "good_enough", prefixShare: 0.6, batchableShare: 0, inferred: ["outputTokens", "bogus"] };

describe("intake validation", () => {
  it("accepts a valid line and drops unknown inferred field names", () => {
    const r = validateIntake({ lines: [good] });
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.lines[0].inferred).toEqual(["outputTokens"]);
  });
  it("rejects invalid enums and out-of-range shares", () => {
    expect(validateIntake({ lines: [{ ...good, task: "poetry" }] }).ok).toBe(false);
    expect(validateIntake({ lines: [{ ...good, prefixShare: 1.5 }] }).ok).toBe(false);
  });
  it("rejects non-object, empty, and oversized outputs", () => {
    expect(validateIntake("hello").ok).toBe(false);
    expect(validateIntake({ lines: [] }).ok).toBe(false);
    expect(validateIntake({ lines: Array(9).fill(good) }).ok).toBe(false);
  });
  it("parses JSON wrapped in code fences and returns undefined for garbage", () => {
    expect(parseModelJson('```json\n{"lines":[]}\n```')).toEqual({ lines: [] });
    expect(parseModelJson("not json")).toBeUndefined();
  });
});
