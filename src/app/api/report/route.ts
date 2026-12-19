import { MODELS } from "../../../data/pricing";
import { analyse } from "../../../engine/engine";
import { rateLimited } from "../../../intake/guard";
import { newId, saveReport, sharingEnabled } from "../../../share/store";
import { validateWorkload } from "../../../share/validate";

const fail = (message: string, status = 200) => Response.json({ ok: false, message }, { status });

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(`report:${ip}`, 10, 10 * 60_000)) return fail("Too many share links created. Try again later.", 429);
  if (!sharingEnabled()) return fail("Sharing is not set up on this deployment.");
  let body: unknown;
  try { body = await req.json(); } catch { return fail("Invalid request."); }
  const v = validateWorkload(body, MODELS.map((m) => m.id));
  if (!v.ok) return fail("That workload could not be shared.");
  // Recompute on the server: never store numbers the browser sent.
  const r = analyse(v.lines, MODELS);
  const id = newId();
  const ok = await saveReport(id, v.lines, { current: r.currentMonthly, optimised: r.optimisedMonthly, savings: r.monthlySavings });
  return ok ? Response.json({ ok: true, id }) : fail("Could not save the report. Please try again.");
}
