# Pricing sources

All prices are USD per 1M tokens (MTok). Official pages only. Re-check before submitting.

## Anthropic
Source page (all lines below): https://platform.claude.com/docs/en/about-claude/pricing â€” checked 2026-12-16
- Claude Fable 5.2: input $8 / output $40 per 1M tokens â€” checked 2026-12-16
- Claude Opus 5.5: input $4 / output $20 per 1M tokens â€” checked 2026-12-16
- Claude Sonnet 5.5: input $2 / output $10 per 1M tokens â€” checked 2026-12-16
- Claude Haiku 5.5: input $0.10 / output $0.50 per 1M tokens (prompts up to 100,000 tokens; $0.50 / $2.50 above that) â€” checked 2026-12-16
- Prompt caching, cache reads: Fable 5.2 $0.20, Opus 5.5 $0.20, Sonnet 5.5 $0.10, Haiku 5.5 $0.01 per 1M tokens (writes cost 1.25x base input for 5 minutes) â€” same URL â€” checked 2026-12-16
- Batch API: 50% discount on input and output tokens, e.g. Sonnet 5.5 batch $1 / $5 â€” same URL (Batch processing section) â€” checked 2026-12-16

### Known simplifications (state these honestly in the report)
- The engine prices cached tokens at the cache-read rate and does not charge the one-time cache write (1.25x), assuming a high hit rate.
- Haiku 5.5 prompts over 100,000 tokens cost more; the engine uses the lower rate.
- Batch and caching discounts are applied together, which the provider says is allowed.

## OpenAI
Source page (all lines below): https://developers.openai.com/api/docs/pricing â€” page copy retrieved 2026-12-15, checked 2026-12-16 (Standard, short context = up to 272,000 input tokens)
- gpt-6.3-astra: input $8 / output $40 per 1M tokens, cached input $0.40 â€” checked 2026-12-16
- gpt-6.2-sol: input $2 / output $10, cached input $0.10 â€” checked 2026-12-16
- gpt-6.1-terra: input $1 / output $5, cached input $0.05 â€” checked 2026-12-16
- gpt-6-luna: input $0.10 / output $0.50, cached input $0.01 â€” checked 2026-12-16
- Batch API: half of Standard on all four (e.g. gpt-6.2-sol batch $1 / $5) â€” same URL (Batch section) â€” checked 2026-12-16
- Cache writes cost more (30m write is 1.25x input); the engine does not charge them (see simplifications above).
- Long-context requests (above 272,000 input tokens) cost more and are not modelled. The page also notes some promotional prices on other models.

## Google (Gemini)
Official page: https://ai.google.dev/gemini-api/docs/pricing (blocks automated access). Read via Google's own copy of the same Gemini API pricing doc: https://aistudio.google.com/docs/pricing â€” checked 2026-12-16. Paid tier, Standard processing, per 1M tokens.
- gemini-4-carbon: input $4.00 / output $20.00, context caching $0.20 (implicit only) â€” checked 2026-12-16
- gemini-4-neon: input $3.00 / output $15.00, context caching $0.15 â€” checked 2026-12-16
- gemini-4-hydrogen: input $1.50 / output $7.50, context caching $0.075 â€” checked 2026-12-16
- gemini-3.5-flash-lite: input $0.30 / output $2.50, context caching $0.03 â€” checked 2026-12-16
- Batch: half of Standard on all four (e.g. gemini-4-carbon batch $2.00 / $10.00) â€” same URL â€” checked 2026-12-16
- Google notes that from January 12, 2027 cache writes on Gemini 4 models cost 1.25x base input. Not modelled.
- Deliberately excluded: gemini-3.8-flash and gemini-3.6-flash, whose listed prices are promotional and double on January 1, 2027.

## Mistral
Source page (all lines below): https://docs.mistral.ai/inference/pricing (USD, Standard tab, page copy retrieved 2026-12-16) â€” checked 2026-12-16
- Mistral Large 4: input $0.70 / output $2.10 per 1M tokens, cached input $0.07 â€” checked 2026-12-16
- Mistral Small 4: input $0.15 / output $0.60, no cached-input price listed â€” checked 2026-12-16
- Ministral 3 (3B): input $0.10 / output $0.10, no cached-input price listed â€” checked 2026-12-16
- Batch: 50% off, per Mistral's own pricing page ("Save 50% on batch API requests"): https://mistral.ai/pricing/api/ â€” checked 2026-12-16. Not independently confirmed per model: the Batch tab of the docs pricing page could not be read, so the 50% figure rests on Mistral's own statement above.
- Third-party sites quote Large 4 at $1.36 / $4.18 (launch rate); Mistral's own page shows $0.70 / $2.10, which is used here.
- Regional (EU) inference adds 10% and is not modelled.

## DeepSeek
Source page (all lines below): https://api-docs.deepseek.com/quick_start/pricing (page copy retrieved 2026-12-17) â€” checked 2026-12-16. Per 1M tokens, **peak** rates (used in the engine):
- deepseek-v4-pro (DeepSeek-V4-Pro-0813): cache-miss input $1.32 / output $3.96, cache-hit input $0.044 â€” checked 2026-12-16
- deepseek-flash (DeepSeek-V4.1-Flash-1214): cache-miss input $0.30 / output $1.20, cache-hit input $0.006 â€” checked 2026-12-16
- Off-peak rates are half of peak (for example Flash $0.15 / $0.60). Peak hours are 01:00â€“04:00 and 06:00â€“10:00 UTC, Monday to Friday, excluding Chinese public holidays. The engine uses peak rates to avoid overstating savings; a real bill with flexible timing can be lower.
- No batch API is listed on this page, so no batch discount is applied to DeepSeek.
- DeepSeek currently lists only two API models, so there is no separate mid-tier model for this provider.
- Third-party sites quote older DeepSeek prices (V3, R1, V4 launch rates); they are not used.

## Open-weight models on Groq
Source pages: https://console.groq.com/docs/models (prices), https://console.groq.com/docs/prompt-caching (cache discount), https://console.groq.com/docs/batch (batch discount) â€” all checked 2026-12-16. Per 1M tokens, production models:
- openai/gpt-oss-120b (OpenAI's open-weight model, hosted by Groq): input $0.33 / output $0.71 â€” checked 2026-12-16
- openai/gpt-oss-20b: input $0.17 / output $0.36 â€” checked 2026-12-16
- Prompt caching: 50% discount on cached input tokens, supported on both models (so $0.165 and $0.085) â€” prompt-caching page â€” checked 2026-12-16
- Batch API: 50% discount, but the listed batch models are Llama 3.3 70B, Llama 3.1 8B and Llama Guard 4 12B, not GPT-OSS, so no batch discount is applied here â€” batch page â€” checked 2026-12-16
- Groq's docs say the batch discount does not stack with the caching discount. The engine currently assumes stacking for providers that allow it; this does not affect any model in the list today, but it must be handled if a Groq batch-eligible model is added.
- Llama 3.1 8B and Llama 3.3 70B are listed as "Contact Sales" on Groq (no public price), so they are not included. Third-party sites still quote old Llama and GPT-OSS prices; they are not used.
- Brief note: the brief asks for an open-weight model on a hosted provider; GPT-OSS qualifies (open weights, hosted by Groq). Groq has only two public production models of this kind, so there is no separate mid-tier.
