import { MODELS } from "../../../data/pricing";
import { analyse } from "../../../engine/engine";
import { sendReportEmail } from "../../../lead/email";
import { saveLead } from "../../../lead/store";
import { validateLead } from "../../../lead/validate";
import { rateLimited } from "../../../intake/guard";
import { loadReport, sharingEnabled } from "../../../share/store";

const fail = (message: string, status = 200) => Response.json({ ok: false, message }, { status });

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(`lead:${ip}`, 5, 10 * 60_000)) return fail("Too many attempts. Please try again later.", 429);
  let body: unknown;
  try { body = await req.json(); } catch { return fail("Invalid request."); }
  const v = validateLead(body);
  if (!v.ok) return v.bot ? Response.json({ ok: true }) : fail(v.error); // bots get a fake success and nothing is stored
  if (!sharingEnabled()) return fail("Saving is not set up on this deployment.");
  const lines = await loadReport(v.lead.reportId);
  if (!lines || !lines.every((l) => MODELS.some((m) => m.id === l.modelId))) return fail("That report was not found.");
  const savings = analyse(lines, MODELS).monthlySavings; // recomputed on the server
  if (!(await saveLead(v.lead, savings))) return fail("Could not save your email. Please try again.");
  const emailed = await sendReportEmail(v.lead.email, v.lead.reportId, v.lead.kind, savings);
  return Response.json({ ok: true, emailed });
}
