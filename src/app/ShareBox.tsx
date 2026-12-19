"use client";
import { useState } from "react";
import type { WorkloadLine } from "../engine/types";

export default function ShareBox({ lines }: { lines: WorkloadLine[] }) {
  const [url, setUrl] = useState(""); const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  async function create() {
    setBusy(true); setMsg("");
    try {
      const res = await fetch("/api/report", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ lines }) });
      const d = await res.json();
      if (d.ok) setUrl(`${window.location.origin}/r/${d.id}`); else setMsg(d.message ?? "Could not create a link.");
    } catch { setMsg("Could not create a link."); }
    setBusy(false);
  }
  return (
    <section className="card" aria-label="Share this report">
      <h2>Share this report</h2>
      <p className="muted">Creates a public link. It shows models, volumes and savings, never your email or company.</p>
      {!url && <button type="button" onClick={create} disabled={busy}>{busy ? "Creating…" : "Create share link"}</button>}
      {msg && <p role="alert">{msg}</p>}
      {url && (
        <div>
          <label>Public link<input readOnly value={url} onFocus={(e) => e.currentTarget.select()} /></label>
          <p>
            <button type="button" onClick={() => navigator.clipboard?.writeText(url).then(() => setMsg("Copied."), () => setMsg("Copy failed. Select the link and copy it."))}>Copy link</button>{" "}
            <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent("I just checked how much my LLM bill could shrink:")}&url=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer"><button type="button" className="ghost">Share on X</button></a>
          </p>
          {msg && <p role="status">{msg}</p>}
        </div>
      )}
    </section>
  );
}
