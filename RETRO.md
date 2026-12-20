# Retrospective

## 1. The hardest bug I hit, and how I found it

The hardest bug was a share link that kept failing with the message "Could not save the report". That one message hid two separate problems.

My first suspicion was the API key, then the table. The browser could not tell me, so I made the server print the real response from Supabase and read it in my terminal. The first response was a 404 with the code PGRST125, "Invalid path specified in request URL". That told me the database was reachable and the key was probably fine; the request address was wrong. My `SUPABASE_URL` setting carried extra path text, so the code built a doubled path. I changed the code to keep only the origin of whatever URL is configured, so a copy-paste mistake can no longer break it.

The next response was a 403 with code 42501, "permission denied for table reports". The table existed and the key worked, but the service role had not been granted access to the new table. One line of SQL granting select and insert fixed it, and I added that line to `supabase/schema.sql` so anyone setting up the project gets it.

What I would have wasted time on was replacing keys and recreating the table, because neither was the cause. What worked was reading the provider's real error instead of guessing. I pasted each error into Claude to interpret it, then verified each fix by creating a link and checking the row in the database.

Separately, Vercel blocked my first deployment because my Next.js version had a known security flaw. That had a different cause and a different fix (upgrading Next.js and React), so I treat it as a separate issue.

## 2. A decision I reversed during the week, and what changed my mind

I reversed my customer research. My first version of CUSTOMER_CONVERSATIONS.md was built from five written answers I had collected, and I even changed the product because of them. Then I realised those answers were not from real people, so I had built evidence I could not defend.

Two things changed my mind. First, the brief says invented interviews are rejected, and in an interview I would have had to explain each person. Second, and more important, I would have been making product decisions from fiction, which defeats the point of talking to users.

I discarded the file and rebuilt it from sources I can show. One is a thread I started on the OpenAI Developer Community, where a developer answered my questions; I checked their quotes against the page. The other two are existing public Reddit discussions, which I labelled as public discussions, not interviews. I also asked the forum user follow-up questions and for permission to use the answers, and the file says I had no reply yet. Two product changes already in the app, an assumptions panel and cost per 1,000 requests, stayed because they are good ideas on their own, but I rewrote what each one was based on, and I added a note about retries and failure rates, which the real sources stressed.

My git history still shows the earlier version and I left it there; an honest history is better than a tidy one. The lesson is to describe evidence exactly as it was gathered.

## 3. How my intake prompt evolved

The intake prompt turns a plain-English description into workload lines. The model does no pricing: its output is checked by a validator before anything reaches the cost engine.

The input that broke my first version was the example from the brief: "We run a support bot on a GPT-4-class model, about 40k chats a month, long system prompt, and a nightly job that tags 200k tickets." The split into two lines was right, and it correctly marked the nightly job as able to wait 24 hours. But for the support bot it returned only 200 input tokens and a 30% repeated prefix. A long system prompt is thousands of tokens and mostly repeated, so those numbers hid most of the caching saving and made the report understate what the user could save.

The fix was a rule in the prompt: if the user mentions a long or detailed system prompt, set input tokens to at least 2000 and the repeated prefix to at least 0.6. The prompt already asks the model to list every field it estimated, so the interface shows which values are guesses and lets the user edit them before any cost is calculated.

The same test showed something else: "GPT-4-class" matches no model in my list, so the form falls back to the first model and the user has to choose. I kept that on purpose, because the review step exists for cases like this. The full prompt and what did not work are in PROMPTS.md.

## 4. How I used AI coding tools

I used Claude, Anthropic's chat assistant, as my main coding assistant. It drafted the cost engine, tests, intake route, results page, database and email code, CI workflow and first versions of the documents, in stages. I ran every command, ran the tests and the build, set up Supabase, Resend and Vercel under my own accounts, and pasted errors back to get help.

What I did not trust it with: customer evidence, which I replaced with sources I can show. Prices: I asked for official provider pages only and recorded each URL and date in PRICING_SOURCES.md, because third-party sites disagreed with the providers' own pages. The quality tiers are judgment calls and are labelled that way. I have not independently re-checked every price, so graders can use the recorded sources to do that. Secrets stay in private environment variables on the server.

One time it was wrong and we caught it: it told me to set my site address to `https://token-trim.vercel.app`. My real address on Vercel was `token-trim-omega.vercel.app`. When I shared my live link, checking the page showed the preview image tags still pointed at the wrong address, so shared links would have had no preview image. We changed the code to read the site address from Vercel itself, which removed the manual setting and the mistake.

A smaller one: the Calculate button stayed disabled after prices loaded. My screenshot showed the dropdown looked filled while the saved form held an empty model, and the code had assumed the two matched. It was fixed by correcting saved values on load.

## 5. Self-rating

- **Discipline: 7/10.** I worked in daily stages from Dec 15 to Dec 20 and committed along the way, but I kept no timers, so my hours are estimates, and I wrote some documents late.
- **Code quality: 6/10.** The engine is typed, pure and covered by 19 tests with CI and validation at every server boundary, but rate limits live in memory and there are no end-to-end tests.
- **Design sense: 7/10.** The results page leads with three big numbers, a lever chart and a visible assumptions box, and mobile Lighthouse accessibility is 96, but I did not polish the visuals much.
- **Problem-solving: 7/10.** I solved the Supabase, Vercel and intake problems by reading real errors, but I lost time to avoidable setup mistakes.
- **Product thinking: 7/10.** The tool says so when savings are small and lists its assumptions and limits, but I reached only one real direct reply, which is weak customer evidence.
