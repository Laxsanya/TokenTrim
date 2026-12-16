"use client";
import { useEffect, useState } from "react";
import { MODELS } from "../data/pricing";
import { analyse } from "../engine/engine";
import type { IntakeLine } from "../intake/schema";
import IntakeBox from "./IntakeBox";
import type { Quality, TaskType, WorkloadLine } from "../engine/types";

const KEY = "tokentrim:lines:v1";
const TASKS: [TaskType, string][] = [["chat", "Chat"], ["classification", "Classification / extraction"], ["summarisation", "Summarisation"], ["code", "Code generation"], ["rag", "RAG / Q&A"], ["agentic", "Agentic / multi-step"]];
const QUALITY: [Quality, string][] = [["frontier", "Must stay frontier"], ["good_enough", "Good enough is fine"], ["cheapest", "Cheapest that works"]];
const blank = (): WorkloadLine => ({ id: crypto.randomUUID(), modelId: MODELS[0]?.id ?? "", requestsPerMonth: 10000, inputTokens: 1000, outputTokens: 300, task: "chat", quality: "good_enough", prefixShare: 0.3, batchableShare: 0 });
const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const num = (v: string) => Math.max(0, Number(v) || 0);

export default function Page() {
  const [lines, setLines] = useState<WorkloadLine[]>([]);
  const [ready, setReady] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => { // restore saved form (must survive reloads)
    try { const p = JSON.parse(localStorage.getItem(KEY) ?? "null"); setLines(Array.isArray(p) && p.length ? p : [blank()]); }
    catch { setLines([blank()]); }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch { /* storage blocked: ignore */ } }, [lines, ready]);

  const applyIntake = (items: IntakeLine[]) => {
    setShow(false);
    setLines(items.map((i) => {
      const q = i.model.toLowerCase();
      const hit = MODELS.find((m) => m.id.toLowerCase() === q) ?? MODELS.find((m) => q.includes(m.id.toLowerCase()));
      return { id: crypto.randomUUID(), modelId: hit?.id ?? MODELS[0]?.id ?? "", requestsPerMonth: i.requestsPerMonth, inputTokens: i.inputTokens,
        outputTokens: i.outputTokens, task: i.task, quality: i.quality, prefixShare: i.prefixShare, batchableShare: i.batchableShare };
    }));
  };
  const up = (id: string, patch: Partial<WorkloadLine>) => setLines((ls) => ls.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  const valid = MODELS.length > 0 && lines.every((l) => MODELS.some((m) => m.id === l.modelId));
  const report = show && valid ? analyse(lines, MODELS) : null;

  if (!ready) return <main><p>Loading…</p></main>;
  return (
    <main>
      <h1>TokenTrim</h1>
      <p>Describe your LLM workload and see what you could save.</p>
      {MODELS.length === 0 && <div className="card warn" role="alert">No models loaded yet. Fill <code>src/data/pricing.ts</code> from official pricing pages.</div>}
      <IntakeBox onApply={applyIntake} />
      {lines.map((l, n) => (
        <section className="card" key={l.id} aria-label={`Workload line ${n + 1}`}>
          <div className="grid">
            <label>Model<select value={l.modelId} onChange={(e) => up(l.id, { modelId: e.target.value })}>{MODELS.map((m) => <option key={m.id} value={m.id}>{m.provider} · {m.id}</option>)}</select></label>
            <label>Requests / month<input type="number" min={0} value={l.requestsPerMonth} onChange={(e) => up(l.id, { requestsPerMonth: num(e.target.value) })} /></label>
            <label>Avg input tokens<input type="number" min={0} value={l.inputTokens} onChange={(e) => up(l.id, { inputTokens: num(e.target.value) })} /></label>
            <label>Avg output tokens<input type="number" min={0} value={l.outputTokens} onChange={(e) => up(l.id, { outputTokens: num(e.target.value) })} /></label>
            <label>Task<select value={l.task} onChange={(e) => up(l.id, { task: e.target.value as TaskType })}>{TASKS.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select></label>
            <label>Quality<select value={l.quality} onChange={(e) => up(l.id, { quality: e.target.value as Quality })}>{QUALITY.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select></label>
            <label>Repeated prefix: {Math.round(l.prefixShare * 100)}%<input type="range" min={0} max={100} value={l.prefixShare * 100} onChange={(e) => up(l.id, { prefixShare: Number(e.target.value) / 100 })} /></label>
            <label>Can wait 24h: {Math.round(l.batchableShare * 100)}%<input type="range" min={0} max={100} value={l.batchableShare * 100} onChange={(e) => up(l.id, { batchableShare: Number(e.target.value) / 100 })} /></label>
          </div>
          {lines.length > 1 && <p><button className="ghost" onClick={() => setLines((ls) => ls.filter((x) => x.id !== l.id))}>Remove line</button></p>}
        </section>
      ))}
      <p><button className="ghost" onClick={() => setLines((ls) => [...ls, blank()])}>+ Add line</button>{" "}<button disabled={!valid} onClick={() => setShow(true)}>Calculate savings</button></p>
      {report && (
        <section aria-live="polite">
          <div className="grid">
            <div className="card"><div>Current / month</div><div className="big">{usd(report.currentMonthly)}</div></div>
            <div className="card"><div>Optimised / month</div><div className="big">{usd(report.optimisedMonthly)}</div></div>
            <div className="card"><div>Annual savings</div><div className="big">{usd(report.annualSavings)}</div></div>
          </div>
          {report.verdict === "efficient" && <p>Your setup already looks efficient — we won&apos;t invent savings.</p>}
          {report.lines.map((r) => (
            <div className="card" key={r.lineId}>
              <strong>{r.targetModelId}</strong> — {usd(r.currentMonthly)} → {usd(r.optimisedMonthly)} / month
              <div>{r.reason}</div>
            </div>
          ))}
        </section>
      )}
    </main>
  );
}
