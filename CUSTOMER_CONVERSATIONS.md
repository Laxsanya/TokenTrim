# Customer research

**Honest note:** I did not complete three live calls in the time available. One source is a thread I started myself on the OpenAI Developer Community, where a developer answered my questions in writing; I asked follow-up questions and for permission to use their answers, and had no reply at the time of writing. The other two are existing public Reddit discussions that I read closely. All three describe how people who pay for LLM APIs manage cost, and I used them to change the product. Quotes are copied from the posts and kept short.

## 1\. TokenBigKing, OpenAI Developer Community

* **Source:** answers to four questions about monitoring cost, cheaper models, frustrations and trust (link: https://community.openai.com/t/developers-using-llm-apis-how-do-you-manage-and-reduce-api-costs/1442851; date read: 20 DECEMBER )
* **Role and stage:** developer building on OpenAI (stage not stated)
* **Approx. monthly LLM spend:** not stated

They log input and output tokens per request and group them by feature, because the total bill shows that something is wrong but not where. They use budget alerts and a weekly check. Routing helped them most: routine work goes to a cheaper model and a stronger one is used only for hard cases or when the first try fails. They test on their own prompts first. Their biggest frustration is comparing models fairly, because token counts per task differ between models. They would trust a recommendation only if the evidence comes from their own workload.

**Quotes**

* "routing helped the most"
* "I trust â€œcost per successful taskâ€ much more than headline pricing."
* "Generic benchmarks alone wouldnâ€™t convince me to switch."

**Most surprising:** even someone who is happy with routing tests on their own prompts first, because a cheaper model can use more tokens or need retries, so price per token can mislead.

**What it changed in the product:** the report's "Assumptions and limits" panel now says tiers are judgment calls, not tests on your prompts, and that cost per successful task is the number to check yourself.

## 2\. Reddit thread: "the API bill is getting uncomfortable" (u/mrtrly, u/wt1j, u/ITSamurai)

* **Source:** a LangChain developer asking what works (link: https://www.reddit.com/r/LangChain/; date read: 20 DECEMBER)
* **Role and stage:** developers building LLM apps (stage not stated)
* **Approx. monthly LLM spend:** not stated

One commenter said caching helps but saves only a modest share, and that sending every request to the same expensive model is the real waste, so routing simple classification and extraction to a small model saves most. They also called batching underrated for jobs that can wait. Another asked how the complexity decision itself is made, since that is also a task with cost and delay. A third said to set up observability first and find out what is causing the cost before changing anything.

**Quotes**

* "prompt caching helps but it's maybe 20-30% savings depending on your use case."
* "This itself is a cognitive task that requires tokens and incurs latency."
* "get all information about what is causing such a cost."

**Most surprising:** deciding which requests are "easy" is not free, so automatic routing has its own cost that headline savings ignore.

**What it changed in the product:** the routing assumption in the panel now states that the share of easy requests is assumed, and that deciding which requests are easy costs tokens and latency and is not counted.

## 3\. Reddit thread: "nobody shares the bill" (agent costs; u/Resident-Log-4754, u/Wezabis2, u/baldbundy)

* **Source:** a thread comparing real running costs of small agents (link: https://www.reddit.com/r/LangChain/; date read: 20 DECEMBER)
* **Role and stage:** solo builders and developers running agents (stage not stated)
* **Approx. monthly LLM spend:** the thread starter said about $15â€“20 a month for the API, plus hosting and their own time

Commenters argued that the monthly total hides retries. A cheaper model that needs extra attempts can cost more per finished result than a pricier one that lands first time. One added that human review time on outputs that never broke is rarely counted. Another warned that routing to a smaller model only saves money if schema failures and retries stay flat, and said to track failure rate per step before optimising token price. One described capping tokens per run, because a retry loop or longer context can double the bill in a day.

**Quotes**

* "Model routing can make the bill look better while making that third line worse."
* "A cheap setup that fails 1 run in 5 isn't cheap."
* "cost per task that actually finished without me touching it"

**Most surprising:** a lower invoice can still mean higher real cost once retries and review time are counted.

**What it changed in the product:** the panel now lists retries, failure rates and human review time as not included, and tells users to compare cost per successful task. The next step I did not build is an optional retry-rate input per line.

## Patterns across the three

All three described cost per successful task, not price per token, as the number that matters, and all three said to test on your own workload before switching.

