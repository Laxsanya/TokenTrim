# Architecture

## System diagram
```mermaid
flowchart LR
  U[Visitor] --> F[Next.js form]
  F -->|plain text| API[/api/intake/]
  API --> G[Guard: rate limit, 1000-char cap, daily cap]
  G --> L[LLM: Groq]
  L --> V[Schema validator]
  V -->|valid| F
  V -->|invalid or error| M[Manual form fallback]
  F --> E[Deterministic cost engine]
  E --> R[Results page]
  R -.planned.-> DB[(Postgres)]
  R -.planned.-> S[Share URL + OG image]
```
Dotted parts are planned and not built yet; update this when they are.

## Data flow
1. User types a description (or fills the form). Form state is saved in `localStorage`.
2. `/api/intake` checks rate limit, length and daily cap, then calls the LLM once with a fixed system prompt.
3. The reply is parsed and validated against the schema; invalid output never reaches the engine.
4. The user reviews and edits the filled form (guessed fields are listed).
5. The engine computes cost, applying levers in a fixed order (downgrade, routing, caching, batch, committed discount), each priced on the state left by the previous one.

## Why this stack
Next.js + TypeScript: one repo for UI and server routes, typed engine shared by client and server, easy Vercel deploy. Plain CSS to keep the bundle small and the setup simple.

## Bounding LLM cost and latency
5 requests per 10 minutes per IP; 1,000-character input cap; 800 max output tokens; 10-second timeout; daily cap (default $2, below the $5 limit) enforced before each call; on any failure the manual form is shown. Limitation: counters are in memory per serverless instance, so the real cap is approximate. Fix: a shared store.

## At 10,000 reports a day
Move rate limits and the spend counter to Redis (Upstash); cache identical descriptions; queue intake with a worker; store reports in Postgres with indexes on the public id; render the Open Graph image on a cache layer; version the pricing table and add a nightly job to re-check prices.
