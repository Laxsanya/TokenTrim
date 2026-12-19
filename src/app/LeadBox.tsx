"use client";
import { useState } from "react";
import type { WorkloadLine } from "../engine/types";

type Verdict = "meterline" | "modest" | "efficient";
export default function LeadBox({ lines, verdict }: { lines: WorkloadLine[]; verdict: Verdict }) {
  const alert = verdict === "efficient";
  const [busy, setBusy] = useState(false); const [msg, setMsg] = useState(""); const [done, setDone] = useState<{ id: string; emailed: boolean } | null>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setMsg("");
    const f = new FormData(e.currentTarget);
    try {
      const r = await (await fetch("/api/report", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ lines }) })).json();
      if (!r.ok) { setMsg(r.message ?? "Could not create your report."); setBusy(false); return; }
      const d = await (await fetch("/api/lead", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({
        email: f.get("email"), company: f.get("company"), role: f.get("role"), spendBand: f.get("spendBand"), website: f.get("website"),
        reportId: r.id, kind: alert ? "price_alert" : "report" }) })).json();
      if (d.ok) setDone({ id: r.id, emailed: Boolean(d.emailed) }); else setMsg(d.message ?? "Something went wrong.");
    } catch { setMsg("Something went wrong. Please try again."); }
    setBusy(false);
  }

  if (done) return (
    <section className="card" aria-live="polite">
      <strong>{alert ? "You're on the list." : "Report saved."}</strong>{" "}
      {done.emailed ? "Check your inbox for the link." : "We couldn't send the email right now, but your report is saved:"}
      {!done.emailed && <p><a href={`/r/${done.id}`}>Open your report</a></p>}
      {verdict === "meterline" && process.env.NEXT_PUBLIC_BOOKING_URL && <p><a className="btn" href={process.env.NEXT_PUBLIC_BOOKING_URL}>Book a call with Meterline</a></p>}
    </section>
  );
  return (
    <section className="card" aria-label={alert ? "Price drop alerts" : "Save this report"}>
      <h2>{alert ? "Tell me when prices drop for my stack" : "Email me this report"}</h2>
      <form onSubmit={submit}>
        <div className="grid">
          <label>Email (required)<input name="email" type="email" required maxLength={254} autoComplete="email" /></label>
          <label>Company (optional)<input name="company" maxLength={100} autoComplete="organization" /></label>
          <label>Role (optional)<select name="role" defaultValue=""><option value="">—</option><option value="founder">Founder</option><option value="eng-lead">Engineering lead</option><option value="engineer">Engineer</option><option value="product">Product</option><option value="other">Other</option></select></label>
          <label>Monthly LLM spend (optional)<select name="spendBand" defaultValue=""><option value="">—</option><option value="lt-500">Under $500</option><option value="500-2k">$500–$2k</option><option value="2k-10k">$2k–$10k</option><option value="10k-50k">$10k–$50k</option><option value="50k-plus">$50k+</option></select></label>
        </div>
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", height: 0, width: 0 }} />
        <p className="muted">We store your email only to send this report{alert ? " and price alerts" : ""}. Your public share link never shows it.</p>
        <p><button type="submit" disabled={busy}>{busy ? "Saving…" : alert ? "Notify me" : "Email me the report"}</button></p>
        {msg && <p role="alert">{msg}</p>}
      </form>
    </section>
  );
}
