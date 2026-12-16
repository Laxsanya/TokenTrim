"use client";
import { useState } from "react";
import type { IntakeLine } from "../intake/schema";

export default function IntakeBox({ onApply }: { onApply: (l: IntakeLine[]) => void }) {
  const [text, setText] = useState(""); const [busy, setBusy] = useState(false); const [msg, setMsg] = useState("");
  async function run() {
    setBusy(true); setMsg("");
    try {
      const res = await fetch("/api/intake", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text }) });
      const d = await res.json();
      if (d.ok) {
        onApply(d.lines);
        const notes = (d.lines as IntakeLine[]).map((l, i) => `Line ${i + 1} estimated: ${l.inferred.join(", ") || "nothing"}`).join(" · ");
        setMsg(`Filled the form below. Please review and edit before calculating. ${notes}`);
      } else setMsg(d.message ?? "AI intake unavailable. Please use the manual form.");
    } catch { setMsg("AI intake unavailable. Please use the manual form."); }
    setBusy(false);
  }
  return (
    <section className="card" aria-label="Describe your workload in plain English">
      <label>Describe your workload in your own words (optional)
        <textarea rows={3} maxLength={1000} value={text} onChange={(e) => setText(e.target.value)}
          placeholder="We run a support bot on a GPT-4-class model, about 40k chats a month, long system prompt, and a nightly job that tags 200k tickets." />
      </label>
      <p><button disabled={busy || !text.trim()} onClick={run}>{busy ? "Reading…" : "Fill the form for me"}</button></p>
      {msg && <p role="status">{msg}</p>}
    </section>
  );
}
