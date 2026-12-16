import { INTAKE_SYSTEM_PROMPT } from "../../../intake/prompt";
import { rateLimited, trySpend } from "../../../intake/guard";
import { parseModelJson, validateIntake } from "../../../intake/schema";

const MAX_CHARS = 1000;
const fail = (message: string, status = 200) => Response.json({ ok: false, fallback: true, message }, { status });

type Provider = "groq" | "anthropic";

/** Calls the configured LLM and returns raw text, or undefined on any failure. */
async function callLlm(provider: Provider, key: string, model: string, text: string, signal: AbortSignal): Promise<string | undefined> {
  if (provider === "anthropic") {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST", signal,
      headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model, max_tokens: 800, system: INTAKE_SYSTEM_PROMPT, messages: [{ role: "user", content: text }] }),
    });
    if (!res.ok) return undefined;
    const d = (await res.json()) as { content?: { type: string; text?: string }[] };
    return d.content?.find((c) => c.type === "text")?.text;
  }
  // Groq: OpenAI-compatible endpoint
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST", signal,
    headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
    body: JSON.stringify({ model, max_tokens: 800, temperature: 0, response_format: { type: "json_object" },
      messages: [{ role: "system", content: INTAKE_SYSTEM_PROMPT }, { role: "user", content: text }] }),
  });
  if (!res.ok) return undefined;
  const d = (await res.json()) as { choices?: { message?: { content?: string } }[] };
  return d.choices?.[0]?.message?.content;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) return fail("Too many requests. Please use the manual form or try again later.", 429);

  let text = "";
  try { text = String(((await req.json()) as { text?: unknown }).text ?? "").trim(); } catch { /* fall through */ }
  if (!text) return fail("Please describe your workload.");
  if (text.length > MAX_CHARS) return fail(`Description is too long (max ${MAX_CHARS} characters). Use the manual form.`);

  const key = process.env.LLM_API_KEY; const model = process.env.INTAKE_MODEL;
  const provider: Provider = process.env.LLM_PROVIDER === "anthropic" ? "anthropic" : "groq";
  if (!key || !model) return fail("AI intake is turned off. Please fill the form manually.");
  // Free tiers cost $0, but we still cap requests/day (cost per call = 0 means cap never trips; set a request limit via INTAKE_MAX_CALLS_PER_DAY).
  const perCall = Number(process.env.INTAKE_COST_PER_CALL_USD ?? "0.01");
  const cap = Number(process.env.DAILY_CAP_USD ?? "2"); // keep <= 5 to honour the brief
  if (!trySpend(perCall, cap)) return fail("AI intake has hit today's limit. Please use the manual form.");

  const ctl = new AbortController(); const timer = setTimeout(() => ctl.abort(), 10_000);
  try {
    const raw = await callLlm(provider, key, model, text, ctl.signal);
    if (!raw) return fail("AI intake failed. Please fill the form manually.");
    const result = validateIntake(parseModelJson(raw));
    if (!result.ok) return fail("The AI returned something we couldn't trust. Please fill the form manually.");
    return Response.json({ ok: true, lines: result.lines });
  } catch {
    return fail("AI intake timed out. Please fill the form manually.");
  } finally { clearTimeout(timer); }
}
