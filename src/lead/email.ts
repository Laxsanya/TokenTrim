const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

/** Sends the transactional email through Resend. Returns false (never throws) so a failed email never loses the lead. */
export async function sendReportEmail(to: string, reportId: string, kind: "report" | "price_alert", savings: number): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  const base = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
  const link = `${base}/r/${reportId}`;
  const subject = kind === "price_alert" ? "You're on the TokenTrim price-drop list" : `Your LLM cost report: save ${usd(savings)}/month`;
  const lead = kind === "price_alert"
    ? "Your setup already looks efficient. We'll email you when prices drop for your stack."
    : `Your report shows about ${usd(savings)} a month in potential savings.`;
  const text = `${lead}\n\nView your report: ${link}\n\nPrices come from official provider pages; savings are estimates.`;
  const html = `<p>${lead}</p><p><a href="${link}">View your report</a></p><p style="color:#666">Prices come from official provider pages; savings are estimates.</p>`;
  try {
    const res = await fetch("https://api.resend.com/emails", { method: "POST",
      headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
      body: JSON.stringify({ from: process.env.EMAIL_FROM ?? "TokenTrim <onboarding@resend.dev>", to: [to], subject, html, text }) });
    if (!res.ok) console.error("sendReportEmail failed:", res.status, (await res.text()).slice(0, 300));
    return res.ok;
  } catch (e) { console.error("sendReportEmail error:", e); return false; }
}
