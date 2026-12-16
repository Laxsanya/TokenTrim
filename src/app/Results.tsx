import { MODELS } from "../data/pricing";
import { LEVER_ORDER } from "../engine/engine";
import { topOptions } from "../engine/options";
import type { Lever, Report, WorkloadLine } from "../engine/types";

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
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
          <p><button type="button" disabled title="Wired up with lead capture">Talk to Meterline (coming soon)</button></p>
        </div>
      )}
      {report.verdict === "efficient" && (
        <div className="card">
          <strong>Your setup already looks efficient.</strong> We won&apos;t invent savings. Prices change often, so you can be told when they drop for your stack.
          <p><button type="button" disabled title="Wired up with lead capture">Tell me when prices drop (coming soon)</button></p>
        </div>
      )}

      <div className="card"><h2>Where the savings come from</h2><LeverChart report={report} /><p className="muted">Levers are applied in this order so nothing is counted twice: downgrade, routing, caching, batch, committed capacity.</p></div>

      {report.lines.map((r, n) => {
        const wl = lines.find((l) => l.id === r.lineId);
        const opts = wl ? topOptions(wl, MODELS, r.currentMonthly) : [];
        return (
          <div className="card" key={r.lineId}>
            <h3>Line {n + 1}: {wl?.modelId} → {r.targetModelId}</h3>
            <p>{usd(r.currentMonthly)} → <strong>{usd(r.optimisedMonthly)}</strong> per month. {r.reason}</p>
            {r.routedModelId && <p className="muted">Assumption: {Math.round(r.routedShare * 100)}% of easy requests are routed to {r.routedModelId}.</p>}
            {opts.length > 0 && (
              <table>
                <caption>Top options for this line (list price, no levers)</caption>
                <thead><tr><th scope="col">Model</th><th scope="col">Per month</th><th scope="col">Tier</th><th scope="col">Trade-off</th></tr></thead>
                <tbody>{opts.map((o) => (<tr key={o.modelId}><th scope="row">{o.provider} · {o.modelId}</th><td>{usd(o.monthly)}</td><td>{o.tier}</td><td>{o.tradeoff}</td></tr>))}</tbody>
              </table>
            )}
          </div>
        );
      })}
    </section>
  );
}
