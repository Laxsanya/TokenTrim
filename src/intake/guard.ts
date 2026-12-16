// NOTE: in-memory state resets per serverless instance. Fine for the assignment; at scale use Redis/Upstash or a DB counter (see ARCHITECTURE.md).
const hits = new Map<string, number[]>();
export function rateLimited(ip: string, max = 5, windowMs = 10 * 60_000): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= max) { hits.set(ip, recent); return true; }
  hits.set(ip, [...recent, now]);
  return false;
}
let day = ""; let spent = 0;
/** Reserve estimated cost; returns false when the daily cap would be exceeded. */
export function trySpend(costUsd: number, capUsd: number): boolean {
  const today = new Date().toISOString().slice(0, 10);
  if (today !== day) { day = today; spent = 0; }
  if (spent + costUsd > capUsd) return false;
  spent += costUsd;
  return true;
}
