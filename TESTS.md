# Tests

Run all: `npm test` (Vitest). CI runs lint, type-check and tests on every push to `main` (`.github/workflows/ci.yml`).

## `src/engine/engine.test.ts` (7 tests, cost engine)
- computes current cost from per-token prices
- downgrades to the cheapest model meeting the quality tier
- never downgrades when quality must stay frontier
- **lever savings sum exactly to total savings (no double counting)**
- prices caching on the recommended model, not the replaced one
- reports efficient setups honestly instead of inventing savings
- throws on unknown model ids

## `src/engine/options.test.ts` (2 tests, top-3 model options)
- returns only models meeting the quality tier, cheapest first
- returns at most three options

## `src/intake/schema.test.ts` (4 tests, LLM output validation)
- accepts a valid line and drops unknown "inferred" field names
- rejects invalid enums and out-of-range shares
- rejects non-object, empty and oversized outputs
- parses JSON wrapped in code fences; returns undefined for garbage

## `src/share/validate.test.ts` (3 tests, workload sent to the server)
- accepts a valid workload and assigns ids server-side
- rejects unknown models
- rejects absurd numbers and too many lines

## `src/lead/validate.test.ts` (3 tests, lead form)
- accepts a valid lead and normalises the email
- rejects invalid emails, overlong company names and unknown enum values
- flags honeypot submissions as bots and rejects bad report ids

**Total: 19 tests.** Engine and option tests use fixture prices, so they do not depend on live pricing data.
