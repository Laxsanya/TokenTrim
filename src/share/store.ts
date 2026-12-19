import type { WorkloadLine } from "../engine/types";

// Talks to Supabase's REST API with the server-only service-role key. No extra dependency needed.
export const cfg = () => {
  const url = process.env.SUPABASE_URL; const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  try { return { url: new URL(url.trim()).origin, key: key.trim() }; } // keep only https://xxx.supabase.co, drop any extra path
  catch { return null; }
};
// Legacy service_role keys are JWTs (start with "eyJ") and go in both headers; new sb_secret_ keys go in apikey only.
export const hdr = (key: string): Record<string, string> => ({ apikey: key, ...(key.startsWith("eyJ") ? { authorization: `Bearer ${key}` } : {}), "content-type": "application/json" });
const ALPHABET = "abcdefghijkmnpqrstuvwxyz23456789"; // 32 chars, no look-alikes
export const ID_RE = /^[a-z2-9]{10}$/;

export function newId(): string {
  const b = crypto.getRandomValues(new Uint8Array(10));
  return Array.from(b, (x) => ALPHABET[x % 32]).join("");
}
export const sharingEnabled = () => cfg() !== null;

export async function saveReport(id: string, lines: WorkloadLine[], s: { current: number; optimised: number; savings: number }): Promise<boolean> {
  const c = cfg(); if (!c) return false;
  try {
    const res = await fetch(`${c.url}/rest/v1/reports`, { method: "POST", headers: { ...hdr(c.key), prefer: "return=minimal" },
      body: JSON.stringify({ id, workload: { lines }, current_monthly: s.current, optimised_monthly: s.optimised, monthly_savings: s.savings }) });
    if (!res.ok) console.error("saveReport failed:", res.status, await res.text());
    return res.ok;
  } catch (e) { console.error("saveReport error:", e); return false; }
}

export async function loadReport(id: string): Promise<WorkloadLine[] | null> {
  const c = cfg(); if (!c || !ID_RE.test(id)) return null;
  try {
    const res = await fetch(`${c.url}/rest/v1/reports?id=eq.${id}&select=workload&limit=1`, { headers: hdr(c.key), cache: "no-store" });
    if (!res.ok) { console.error("loadReport failed:", res.status, await res.text()); return null; }
    const rows = (await res.json()) as { workload?: { lines?: WorkloadLine[] } }[];
    return rows[0]?.workload?.lines ?? null;
  } catch { return null; }
}
