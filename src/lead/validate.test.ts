import { describe, expect, it } from "vitest";
import { validateLead } from "./validate";

const base = { email: "  Dev@Example.COM ", reportId: "abcdefghjk", kind: "report" };
describe("validateLead", () => {
  it("accepts a valid lead and normalises the email", () => {
    const r = validateLead({ ...base, company: "Acme", role: "founder", spendBand: "2k-10k" });
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.lead.email).toBe("dev@example.com");
  });
  it("rejects invalid emails, overlong company names and unknown enum values", () => {
    expect(validateLead({ ...base, email: "nope" }).ok).toBe(false);
    expect(validateLead({ ...base, company: "x".repeat(101) }).ok).toBe(false);
    expect(validateLead({ ...base, role: "wizard" }).ok).toBe(false);
  });
  it("flags honeypot submissions as bots and rejects bad report ids", () => {
    const bot = validateLead({ ...base, website: "http://spam" });
    expect(bot.ok).toBe(false);
    if (!bot.ok) expect(bot.bot).toBe(true);
    expect(validateLead({ ...base, reportId: "../etc" }).ok).toBe(false);
  });
});
