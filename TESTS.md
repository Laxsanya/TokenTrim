# Tests

Run all: `npm test` (Vitest).

## `src/engine/engine.test.ts` (7 tests, cost engine)
- computes current cost from per-token prices
- downgrades to the cheapest model meeting the quality tier
- never downgrades when quality must stay frontier
- **lever savings sum exactly to total savings (no double counting)**
- prices caching on the recommended model, not the replaced one
- reports efficient setups honestly instead of inventing savings
- throws on unknown model ids

## `src/intake/schema.test.ts` (4 tests, LLM output validation)
- accepts a valid line and drops unknown "inferred" field names
- rejects invalid enums and out-of-range shares
- rejects non-object, empty and oversized outputs
- parses JSON wrapped in code fences; returns undefined for garbage

Engine tests use fixture prices, so they do not depend on live pricing data.
