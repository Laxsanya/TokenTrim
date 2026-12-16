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

## OpenAI, Google, Mistral, DeepSeek, Groq/Together
TODO
