/**
 * Public base URL of the site. On Vercel the production domain is provided automatically
 * (VERCEL_PROJECT_PRODUCTION_URL, no manual setting), so links and preview images can't point at a wrong address.
 * NEXT_PUBLIC_SITE_URL is the fallback for other hosts; localhost is the last resort for local development.
 */
export function siteUrl(): string {
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const raw = vercel ? `https://${vercel}` : process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return raw.trim().replace(/\/$/, "");
}
