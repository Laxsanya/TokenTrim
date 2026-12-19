import { cfg, hdr } from "../share/store";
import type { Lead } from "./validate";

export async function saveLead(l: Lead, savings: number): Promise<boolean> {
  const c = cfg(); if (!c) return false;
  try {
    const res = await fetch(`${c.url}/rest/v1/leads`, { method: "POST", headers: { ...hdr(c.key), prefer: "return=minimal" },
      body: JSON.stringify({ email: l.email, company: l.company ?? null, role: l.role ?? null, spend_band: l.spendBand ?? null,
        report_id: l.reportId, kind: l.kind, monthly_savings: savings }) });
    if (!res.ok) console.error("saveLead failed:", res.status, (await res.text()).slice(0, 300));
    return res.ok;
  } catch (e) { console.error("saveLead error:", e); return false; }
}
