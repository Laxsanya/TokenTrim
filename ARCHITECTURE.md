# Architecture

## System diagram
```mermaid
flowchart LR
  U[Visitor] --> F[Next.js app on Vercel]
  F -->|plain text| I[/api/intake/]
  I --> G[Guards: rate limit, 1000-char cap, daily cap]
  G --> L[LLM on Groq]
  L --> V[Schema validator]
  V -->|valid| F
  V -->|invalid or error| M[Manual form fallback]
  F --> E[Cost engine: pure TypeScript]
  E --> R[Results page]
  R -->|create link| S[/api/report/]
  S --> DB1[(Supabase: reports)]
  R -->|email me| LD[/api/lead/]
  LD --> DB2[(Supabase: leads)]
  LD --> EM[Resend email]
  P[/r/id page + OG image/] --> DB1
```

## Data flow: plain English to final report
1. The visitor types a description or fills the form. Form state is saved in `localStorage`, so it survives reloads.
2. `/api/intake` checks the per-IP rate limit, the length cap and the daily cap, then makes one LLM call with a fixed system prompt (see PROMPTS.md).
3. The reply is parsed and validated against a schema. Invalid output never reaches the engine; the visitor sees the manual form with a clear message.
4. The visitor reviews and edits the filled form; values the AI estimated are listed.
5. The engine (pure functions, no AI) computes costs. Levers are applied in a fixed order: downgrade, routing, caching, batch, committed discount. Each lever is priced on the state left by the previous one, so nothing is counted twice.
6. "Create share link" sends the workload to `/api/report`. The server re-validates it, **recomputes** the savings itself and stores only models, volumes and settings in `reports`.
7. `/r/[id]` renders the public report from the stored workload. A generated Open Graph image shows the savings figure. Email and company are never in `reports`.
8. "Email me this report" saves the lead in a separate `leads` table and sends the report link through Resend. If the email cannot be sent, the lead is still saved and the link is shown on screen.

## Why this stack
- **Next.js + TypeScript:** one repo for UI, API routes and the OG image; the typed engine is shared by browser and server; one-click Vercel deploy.
- **Plain CSS:** small bundle (Lighthouse mobile: Performance 100, Accessibility 96, Best Practices 100).
- **Supabase (Postgres) over its REST API:** free tier, no extra dependency, row-level security on with no policies so only the server key can read or write.
- **Resend:** free transactional email with a simple HTTP API.
- **Groq:** free-tier LLM access for the intake step.

## Bounding LLM cost and latency
- 5 intake requests per 10 minutes per IP; 1,000-character input cap; 800 max output tokens; 10-second timeout.
- A daily cap (default $2, below the $5 limit) is checked before every call. When the cap is hit, the visitor sees "AI intake has hit today's limit" and gets the manual form, which needs no AI.
- Any failure (timeout, bad status, invalid JSON, schema failure) falls back to the manual form.
- Limitation: counters live in memory per serverless instance, so the cap is approximate across instances. A shared store would make it exact.

## Abuse protection elsewhere
Share links: 10 per 10 minutes per IP, server-side validation of every field. Lead form: 5 per 10 minutes per IP, hidden honeypot field (bots get a fake success and nothing is stored), email and field validation, report must exist.

## At 10,000 reports a day
- Move rate limits and the spend counter to Redis (for example Upstash) so they are exact across instances.
- Cache identical intake descriptions; queue intake behind a worker if latency matters.
- Index `reports.id` and `leads.created_at`; archive old reports.
- Cache the OG image at the CDN and render the report page with incremental static regeneration.
- Version the pricing table and run a nightly job that re-checks official pricing pages and alerts on changes.
- Verify a sending domain with Resend and add retries and a bounce queue.
