import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MODELS } from "../../../data/pricing";
import { analyse } from "../../../engine/engine";
import { loadReport } from "../../../share/store";
import Results from "../../Results";

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

async function getReport(id: string) {
  const lines = await loadReport(id);
  if (!lines || !lines.every((l) => MODELS.some((m) => m.id === l.modelId))) return null;
  return { lines, report: analyse(lines, MODELS) };
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const r = await getReport((await params).id);
  if (!r) return { title: "Report not found" };
  const title = r.report.verdict === "efficient" ? "This LLM setup is already efficient" : `This team could save ${usd(r.report.monthlySavings)}/month on LLM costs`;
  const description = `${usd(r.report.currentMonthly)}/mo → ${usd(r.report.optimisedMonthly)}/mo. Free LLM cost report by TokenTrim.`;
  return { title, description, openGraph: { title, description, type: "website" }, twitter: { card: "summary_large_image", title, description } };
}

export default async function SharedReport({ params }: { params: Promise<{ id: string }> }) {
  const r = await getReport((await params).id);
  if (!r) notFound();
  return (
    <main>
      <h1>LLM cost report</h1>
      <p className="muted">Shared report. Email and company details are never included. Prices checked against official provider pages.</p>
      <Results report={r.report} lines={r.lines} />
      <p><Link href="/"><button type="button">Run your own report (free)</button></Link></p>
    </main>
  );
}
