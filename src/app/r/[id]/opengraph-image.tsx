import { ImageResponse } from "next/og";
import { MODELS } from "../../../data/pricing";
import { analyse } from "../../../engine/engine";
import { loadReport } from "../../../share/store";

export const alt = "TokenTrim LLM cost report";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const lines = await loadReport((await params).id);
  const ok = lines && lines.every((l) => MODELS.some((m) => m.id === l.modelId));
  const r = ok ? analyse(lines, MODELS) : null;
  const headline = !r ? "LLM cost report" : r.verdict === "efficient" ? "Already efficient" : `Save ${usd(r.monthlySavings)}/mo`;
  const sub = !r ? "Find out what your LLM bill is wasting" : `${usd(r.currentMonthly)}/mo → ${usd(r.optimisedMonthly)}/mo · ${usd(r.annualSavings)} a year`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#0f1115", color: "#eef1f5" }}>
        <div style={{ fontSize: 36, color: "#4f8cff", display: "flex" }}>TokenTrim</div>
        <div style={{ fontSize: 120, fontWeight: 800, marginTop: 24, display: "flex" }}>{headline}</div>
        <div style={{ fontSize: 44, marginTop: 16, color: "#b8c0cc", display: "flex" }}>{sub}</div>
        <div style={{ fontSize: 32, marginTop: 56, color: "#9aa4b2", display: "flex" }}>on LLM API costs · free report</div>
      </div>
    ),
    { ...size },
  );
}
