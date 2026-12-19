export const ROLES = ["founder", "eng-lead", "engineer", "product", "other"] as const;
export const BANDS = ["lt-500", "500-2k", "2k-10k", "10k-50k", "50k-plus"] as const;
export interface Lead { email: string; company?: string; role?: string; spendBand?: string; reportId: string; kind: "report" | "price_alert" }
export type LeadResult = { ok: true; lead: Lead } | { ok: false; error: string; bot?: boolean };

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ID = /^[a-z2-9]{10}$/;

export function validateLead(raw: unknown): LeadResult {
  if (!isObj(raw)) return { ok: false, error: "bad request" };
  if (typeof raw.website === "string" && raw.website.length > 0) return { ok: false, error: "bot", bot: true }; // honeypot field
  const email = typeof raw.email === "string" ? raw.email.trim().toLowerCase() : "";
  if (email.length > 254 || !EMAIL.test(email)) return { ok: false, error: "Please enter a valid email." };
  const company = typeof raw.company === "string" ? raw.company.trim() : "";
  if (company.length > 100) return { ok: false, error: "Company name is too long." };
  const role = typeof raw.role === "string" && raw.role ? raw.role : undefined;
  if (role && !(ROLES as readonly string[]).includes(role)) return { ok: false, error: "Invalid role." };
  const spendBand = typeof raw.spendBand === "string" && raw.spendBand ? raw.spendBand : undefined;
  if (spendBand && !(BANDS as readonly string[]).includes(spendBand)) return { ok: false, error: "Invalid spend band." };
  if (typeof raw.reportId !== "string" || !ID.test(raw.reportId)) return { ok: false, error: "Missing report." };
  const kind = raw.kind === "price_alert" ? "price_alert" : "report";
  return { ok: true, lead: { email, company: company || undefined, role, spendBand, reportId: raw.reportId, kind } };
}
