# Dev log

The day-by-day record of the build is in BUILD_LOG.md. This file collects engineering notes that do not fit there.

## CI
GitHub Actions (`.github/workflows/ci.yml`) runs lint, type-check and the Vitest suite on every push to `main`.

## Known limitations
- Rate limits and the daily LLM spend cap are kept in memory per serverless instance, so they are approximate across instances.
- On Resend's free plan, email is delivered only to the account owner until a domain is verified. Leads are still stored and the report link is shown on screen.
- Quality tiers are judgment calls based on provider descriptions, not tests on a user's prompts. Benchmark links are leaderboard home pages.
- Prices were taken from official provider pages on 2026-12-16 and 2026-12-17 and should be re-checked before relying on them. The Mistral batch discount is not confirmed per model.
- Customer research is one thread I started plus two public discussions, not three live interviews.
