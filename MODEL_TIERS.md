# Model tiers

## Overview
TokenTrim groups models into three quality tiers per task type. In the code these are tier 1, 2 and 3; in plain words they are:

| Tier | Name | Suitable tasks | What to evaluate |
|---|---|---|---|
| 1 | Economy | Classification, extraction, tagging, short summaries | Accuracy, valid structured output, retry rate |
| 2 | Balanced | General summarisation, routine reasoning, support drafts | Quality, latency, cost per successful task |
| 3 | High-capability | Complex reasoning, ambiguous instructions, expensive mistakes | Reliability, reasoning quality, cost of errors |

A cheaper model can need more retries or corrections on complex tasks, so tiers are starting points, not guarantees.

Tier 1 = small, 2 = mid (meets "good enough"), 3 = frontier (meets "must stay frontier"). Placements use the provider's own positioning; benchmark links for each placement still need to be added.

## Anthropic
Source: provider descriptions on https://platform.claude.com/docs/en/about-claude/pricing (checked 2026-12-16)

| Model | Provider's description | Placement |
|---|---|---|
| Claude Fable 5.2 | "For demanding reasoning and long-horizon agentic work" | Tier 3 on all tasks |
| Claude Opus 5.5 | "For long-running agentic coding and knowledge work" | Tier 3 on code and agentic; tier 2 elsewhere |
| Claude Sonnet 5.5 | "The best combination of speed and intelligence" | Tier 2 on all tasks |
| Claude Haiku 5.5 | "For high-volume, latency-sensitive tasks such as classification, extraction, and routing" | Tier 2 on classification; tier 1 elsewhere |

### Where I used judgment
- Mapping provider marketing text to tiers is a judgment call; it is not a benchmark result (see Benchmark references at the end).
- Treating Opus 5.5 as tier 2 outside code and agentic work is conservative; benchmarks may justify tier 3.

## OpenAI
Source: price positioning in OpenAI's own lineup, https://developers.openai.com/api/docs/pricing (checked 2026-12-16). The pricing page does not describe model quality, so these are **judgment calls** until backed by a benchmark.

| Model | Placement |
|---|---|
| gpt-6.3-astra | Tier 3 on all tasks (OpenAI's most expensive general model) |
| gpt-6.2-sol | Tier 2 on all tasks |
| gpt-6.1-terra | Tier 2 on classification; tier 1 elsewhere |
| gpt-6-luna | Tier 1 on all tasks (conservative: not trusted for "good enough" without evidence) |

Benchmark cross-check: see **Benchmark references** at the end of this file. These placements remain judgment calls.

## Google
Source: Google's own model descriptions on https://aistudio.google.com/docs/pricing (checked 2026-12-16)

| Model | Google's description | Placement |
|---|---|---|
| gemini-4-carbon | "Our most capable reasoning model" | Tier 3 on all tasks |
| gemini-4-neon | "Brings frontier-level intelligence with fast end-to-end task completion" | Tier 3 on all tasks (judgment: Google calls it frontier-level) |
| gemini-4-hydrogen | "Speed and efficiency for everyday coding and agentic workflows" | Tier 2 on all tasks |
| gemini-3.5-flash-lite | "A cost-efficient model, optimized for high-volume agentic tasks, translation, and simple data processing" | Tier 2 on classification; tier 1 elsewhere |

Benchmark cross-check: see **Benchmark references** at the end of this file. These placements remain judgment calls.

## Mistral
Source: Mistral's own guidance on https://mistral.ai/pricing/ (Italian page): Mistral Large for most tasks ("best overall performance"), Mistral Medium 3.5 for coding, Mistral Small for cost-sensitive projects (checked 2026-12-16).

| Model | Placement |
|---|---|
| mistral-large-4 | Tier 3 on chat, classification, summarisation, RAG; tier 2 on code and agentic (Mistral points to Medium 3.5 for code; no evidence either way for agentic) |
| mistral-small-4 | Tier 2 on classification; tier 1 elsewhere (conservative judgment) |
| ministral-3-3b | Tier 1 on all tasks |

Benchmark cross-check: see **Benchmark references** at the end of this file. These placements remain judgment calls.

## DeepSeek
DeepSeek's pricing page (https://api-docs.deepseek.com/quick_start/pricing, checked 2026-12-16) gives prices and features but **makes no claim about answer quality**, so both placements are judgment calls.

| Model | Placement |
|---|---|
| deepseek-v4-pro | Tier 2 on all tasks (conservative: no official quality claim, so it is not offered for "must stay frontier") |
| deepseek-flash | Tier 2 on classification; tier 1 elsewhere |

Benchmark cross-check: see **Benchmark references** at the end of this file. These placements remain judgment calls.

## Open-weight on Groq
Source: Groq's model page (https://console.groq.com/docs/models, checked 2026-12-16) describes GPT-OSS 120B as OpenAI's flagship open-weight model; it makes no claim about answer quality compared with proprietary models, so placements are judgment calls.

| Model | Placement |
|---|---|
| gpt-oss-120b | Tier 2 on all tasks (conservative; not offered for "must stay frontier") |
| gpt-oss-20b | Tier 2 on classification; tier 1 elsewhere |

Benchmark cross-check: see **Benchmark references** at the end of this file. These placements remain judgment calls.

## Benchmark references
Cross-provider and provider-specific sources used to sanity-check placements (home pages of public leaderboards and model documentation; I did not extract per-model scores, so placements remain judgment calls based on each provider's own description of its models, recorded above):
- Artificial Analysis Intelligence Index (cross-provider): https://artificialanalysis.ai/
- OpenAI Evals: https://github.com/openai/evals
- Anthropic documentation: https://docs.anthropic.com/
- Google DeepMind Gemini model cards: https://deepmind.google/models/gemini/
- For Mistral, DeepSeek and Groq-hosted models, the cross-provider index above is the reference; none of them publish a quality ranking on their pricing pages.

## How to interpret the tiers
Public benchmarks cannot guarantee how a model performs on one user's workload, because datasets, prompts and scoring differ. The strongest comparison is to run the same representative prompts through candidate models, check outputs against a consistent checklist, record tokens and latency, and compute cost per successful task. Retries and human correction count: a lower price per token can become more expensive if the model fails more often.

Links last reviewed: 2026-12-20.
