# Pricing sources

All prices are USD per 1M tokens (MTok). Official pages only. Re-check before submitting.

## Anthropic
Source page (all lines below): https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-16
- Claude Fable 5.2: input $8 / output $40 per 1M tokens — checked 2026-12-16
- Claude Opus 5.5: input $4 / output $20 per 1M tokens — checked 2026-12-16
- Claude Sonnet 5.5: input $2 / output $10 per 1M tokens — checked 2026-12-16
- Claude Haiku 5.5: input $0.10 / output $0.50 per 1M tokens (prompts up to 100,000 tokens; $0.50 / $2.50 above that) — checked 2026-12-16
- Prompt caching, cache reads: Fable 5.2 $0.20, Opus 5.5 $0.20, Sonnet 5.5 $0.10, Haiku 5.5 $0.01 per 1M tokens (writes cost 1.25x base input for 5 minutes) — same URL — checked 2026-12-16
- Batch API: 50% discount on input and output tokens, e.g. Sonnet 5.5 batch $1 / $5 — same URL (Batch processing section) — checked 2026-12-16

### Known simplifications (state these honestly in the report)
- The engine prices cached tokens at the cache-read rate and does not charge the one-time cache write (1.25x), assuming a high hit rate.
- Haiku 5.5 prompts over 100,000 tokens cost more; the engine uses the lower rate.
- Batch and caching discounts are applied together, which the provider says is allowed.

## OpenAI
Source page (all lines below): https://developers.openai.com/api/docs/pricing — page copy retrieved 2026-12-15, checked 2026-12-16 (Standard, short context = up to 272,000 input tokens)
- gpt-6.3-astra: input $8 / output $40 per 1M tokens, cached input $0.40 — checked 2026-12-16
- gpt-6.2-sol: input $2 / output $10, cached input $0.10 — checked 2026-12-16
- gpt-6.1-terra: input $1 / output $5, cached input $0.05 — checked 2026-12-16
- gpt-6-luna: input $0.10 / output $0.50, cached input $0.01 — checked 2026-12-16
- Batch API: half of Standard on all four (e.g. gpt-6.2-sol batch $1 / $5) — same URL (Batch section) — checked 2026-12-16
- Cache writes cost more (30m write is 1.25x input); the engine does not charge them (see simplifications above).
- Long-context requests (above 272,000 input tokens) cost more and are not modelled. The page also notes some promotional prices on other models.

## Google (Gemini)
TODO

## Mistral
TODO

## DeepSeek
TODO

## Open-weight on Groq / Together
TODO
