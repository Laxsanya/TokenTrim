import { MODELS } from "../data/pricing";
import { COMMITTED_DISCOUNT, LEVER_ORDER, ROUTABLE_SHARE } from "../engine/engine";
import { topOptions } from "../engine/options";
import type { Lever, Report, WorkloadLine } from "../engine/types";

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const usd2 = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 });
const pct = (n: number) => `${Math.round(n * 100)}%`;
const LABEL: Record<Lever, string> = { downgrade: "Model downgrade", routing: "Routing easy requests", caching: "Prompt caching", batch: "Batch pricing", committed: "Meterline committed capacity (20%)" };

function LeverChart({ report }: { report: Report }) {
  const totals = LEVER_ORDER.map((l) => ({ l, v: report.lines.reduce((s, x) => s + x.leverSavings[l], 0) }));
  const max = Math.max(...totals.map((t) => t.v), 1);
  return (
    <svg viewBox="0 0 640 230" width="100%" role="img" aria-label={`Monthly savings by lever: ${totals.map((t) => `${LABEL[t.l]} ${usd(t.v)}`).join(", ")}`}>
      {totals.map((t, i) => (
        <g key={t.l} transform={`translate(0 ${i * 44 + 8})`}>
          <text x="0" y="12" fill="#b8c0cc" fontSize="13">{LABEL[t.l]}</text>
          <rect x="0" y="18" width={Math.max((t.v / max) * 560, 2)} height="16" rx="4" fill="#4f8cff" />
          <text x={Math.max((t.v / max) * 560, 2) + 8} y="31" fill="#eef1f5" fontSize="13">{usd(t.v)}/mo</text>
        </g>
      ))}
    </svg>
  );
}

export default function Results({ report, lines }: { report: Report; lines: WorkloadLine[] }) {
  return (
    <section aria-live="polite">
      <div className="grid">
        <div className="card"><div>Current / month</div><div className="big">{usd(report.currentMonthly)}</div></div>
        <div className="card"><div>Optimised / month</div><div className="big">{usd(report.optimisedMonthly)}</div></div>
        <div className="card"><div>Annual savings</div><div className="big">{usd(report.annualSavings)}</div></div>
      </div>

      {report.verdict === "meterline" && (
        <div className="card cta">
          <strong>You could save {usd(report.monthlySavings)} a month.</strong> Meterline sells committed API capacity at a discount and routes each request to the cheapest model that can handle it, which captures more of this automatically.
          {process.env.NEXT_PUBLIC_BOOKING_URL ? <p><a className="btn" href={process.env.NEXT_PUBLIC_BOOKING_URL}>Talk to Meterline</a></p> : <p className="muted">Save your report below and Meterline can follow up.</p>}
        </div>
      )}
      {report.verdict === "efficient" && (
        <div className="card">
          <strong>Your setup already looks efficient.</strong> We won&apos;t invent savings. Prices change often, so you can sign up below to be told when they drop for your stack.
          
        </div>
      )}

      <div className="card"><h2>Where the savings come from</h2><LeverChart report={report} /><p className="muted">Levers are applied in this order so nothing is counted twice: downgrade, routing, caching, batch, committed capacity.</p></div>

      <details className="card" open>
        <summary><strong>Assumptions and limits</strong></summary>
        <ul>
          <li>Prices come from each provider&apos;s official pricing page (see PRICING_SOURCES.md) and are per million tokens.</li>
          <li>Quality tiers are judgment calls based on provider descriptions. They are not tests on your prompts, so try a cheaper model on your own examples before switching.</li>
          <li>Routing assumes a share of requests are easy enough for a small model (for example {pct(ROUTABLE_SHARE.chat)} for chat, {pct(ROUTABLE_SHARE.classification)} for classification, {pct(ROUTABLE_SHARE.agentic)} for agentic work). Deciding which requests are easy also costs tokens and latency, which is not counted.</li>
          <li>Meterline committed capacity is a flat {pct(COMMITTED_DISCOUNT)} off list price.</li>
          <li>Caching uses each provider&apos;s cache-read price and ignores one-time cache-write fees. Batch pricing is applied only where the provider offers it.</li>
          <li>Latency, rate limits and future growth in your volume are not included. Retries, failure rates and human review time are not included either, so the number to check in your own test is cost per successful task, not price per token.</li>
        </ul>
      </details>

      {report.lines.map((r, n) => {
        const wl = lines.find((l) => l.id === r.lineId);
        const opts = wl ? topOptions(wl, MODELS, r.currentMonthly) : [];
        return (
          <div className="card" key={r.lineId}>
            <h3>Line {n + 1}: {wl?.modelId} → {r.targetModelId}</h3>
            <p>{usd(r.currentMonthly)} → <strong>{usd(r.optimisedMonthly)}</strong> per month. {r.reason}</p>
            {wl && wl.requestsPerMonth > 0 && <p className="muted">Per 1,000 requests: {usd2(r.currentMonthly / (wl.requestsPerMonth / 1000))} → {usd2(r.optimisedMonthly / (wl.requestsPerMonth / 1000))}</p>}
            {r.routedModelId && <p className="muted">Assumption: {Math.round(r.routedShare * 100)}% of easy requests are routed to {r.routedModelId}.</p>}
            {opts.length > 0 && (
              <table>
                <caption>Top options for this line (list price, no levers)</caption>
                <thead><tr><th scope="col">Model</th><th scope="col">Per month</th><th scope="col">Per 1,000 requests</th><th scope="col">Tier</th><th scope="col">Trade-off</th></tr></thead>
                <tbody>{opts.map((o) => (<tr key={o.modelId}><th scope="row">{o.provider} · {o.modelId}</th><td>{usd(o.monthly)}</td><td>{wl && wl.requestsPerMonth > 0 ? usd2(o.monthly / (wl.requestsPerMonth / 1000)) : "—"}</td><td>{o.tier}</td><td>{o.tradeoff}</td></tr>))}</tbody>
              </table>
            )}
          </div>
        );
      })}
    </section>
  );
}
