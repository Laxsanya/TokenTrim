# Model tiers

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
- Mapping provider marketing text to tiers is a judgment call; it is not a benchmark result. TODO(you): add at least one public benchmark or leaderboard link per placement and adjust tiers where the data disagrees.
- Treating Opus 5.5 as tier 2 outside code and agentic work is conservative; benchmarks may justify tier 3.

## OpenAI
Source: price positioning in OpenAI's own lineup, https://developers.openai.com/api/docs/pricing (checked 2026-12-16). The pricing page does not describe model quality, so these are **judgment calls** until backed by a benchmark.

| Model | Placement |
|---|---|
| gpt-6.3-astra | Tier 3 on all tasks (OpenAI's most expensive general model) |
| gpt-6.2-sol | Tier 2 on all tasks |
| gpt-6.1-terra | Tier 2 on classification; tier 1 elsewhere |
| gpt-6-luna | Tier 1 on all tasks (conservative: not trusted for "good enough" without evidence) |

TODO(you): link OpenAI model pages or a public leaderboard for each placement and change tiers if the evidence disagrees.

## Google
Source: Google's own model descriptions on https://aistudio.google.com/docs/pricing (checked 2026-12-16)

| Model | Google's description | Placement |
|---|---|---|
| gemini-4-carbon | "Our most capable reasoning model" | Tier 3 on all tasks |
| gemini-4-neon | "Brings frontier-level intelligence with fast end-to-end task completion" | Tier 3 on all tasks (judgment: Google calls it frontier-level) |
| gemini-4-hydrogen | "Speed and efficiency for everyday coding and agentic workflows" | Tier 2 on all tasks |
| gemini-3.5-flash-lite | "A cost-efficient model, optimized for high-volume agentic tasks, translation, and simple data processing" | Tier 2 on classification; tier 1 elsewhere |

TODO(you): back these with a public benchmark or leaderboard, especially treating Neon as tier 3.

## Mistral
Source: Mistral's own guidance on https://mistral.ai/pricing/ (Italian page): Mistral Large for most tasks ("best overall performance"), Mistral Medium 3.5 for coding, Mistral Small for cost-sensitive projects (checked 2026-12-16).

| Model | Placement |
|---|---|
| mistral-large-4 | Tier 3 on chat, classification, summarisation, RAG; tier 2 on code and agentic (Mistral points to Medium 3.5 for code; no evidence either way for agentic) |
| mistral-small-4 | Tier 2 on classification; tier 1 elsewhere (conservative judgment) |
| ministral-3-3b | Tier 1 on all tasks |

TODO(you): Mistral's guidance compares its own models only. Add a public benchmark or leaderboard before relying on "Large 4 = frontier".

## DeepSeek
DeepSeek's pricing page (https://api-docs.deepseek.com/quick_start/pricing, checked 2026-12-16) gives prices and features but **makes no claim about answer quality**, so both placements are judgment calls.

| Model | Placement |
|---|---|
| deepseek-v4-pro | Tier 2 on all tasks (conservative: no official quality claim, so it is not offered for "must stay frontier") |
| deepseek-flash | Tier 2 on classification; tier 1 elsewhere |

TODO(you): add a public benchmark or leaderboard link. If it supports tier 3 for V4 Pro on some tasks, raise it there with the link.

## Open-weight on Groq
Source: Groq's model page (https://console.groq.com/docs/models, checked 2026-12-16) describes GPT-OSS 120B as OpenAI's flagship open-weight model; it makes no claim about answer quality compared with proprietary models, so placements are judgment calls.

| Model | Placement |
|---|---|
| gpt-oss-120b | Tier 2 on all tasks (conservative; not offered for "must stay frontier") |
| gpt-oss-20b | Tier 2 on classification; tier 1 elsewhere |

TODO(you): add a public benchmark or leaderboard link for both, and raise or lower tiers if the evidence says so.
