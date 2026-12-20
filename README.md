# TokenTrim

TokenTrim is a free web app that turns a plain-English description of an LLM workload into a sourced cost breakdown, cheaper model options and a shareable report. It is for engineers and founders who want to cut their API bill, and it doubles as a lead-generation tool for Meterline (a fictional company created for this assignment).

**Live demo:** https://token-trim-omega.vercel.app/
**Demo video:** 
https://github.com/user-attachments/assets/b6524ea5-212a-4618-9491-a840cc6e17bd
**Screenshots:** <img width="1142" height="737" alt="image" src="https://github.com/user-attachments/assets/127f4857-7dc6-47b7-9055-bede747f4ef9" />
<img width="1162" height="907" alt="image" src="https://github.com/user-attachments/assets/0f02da47-4f4c-4979-9803-149e7ada0ff3" />
<img width="1211" height="888" alt="image" src="https://github.com/user-attachments/assets/e5910ccd-bc0d-4a35-9d4e-91ce18902526" />


Lighthouse (mobile, PageSpeed Insights, 2026-12-19): Performance 100, Accessibility 96, Best Practices 100, SEO 100.

## Quick start
```
npm install
npm test
npm run dev        # http://localhost:3000
```
Copy `.env.example` to `.env.local` and fill it in. Without these variables the app still works: AI intake is off, and sharing and email are disabled.

| Variable | Purpose |
|---|---|
| `LLM_PROVIDER`, `LLM_API_KEY`, `INTAKE_MODEL` | LLM for plain-English intake (Groq by default) |
| `DAILY_CAP_USD`, `INTAKE_COST_PER_CALL_USD` | Daily LLM spend cap (default $2) |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | Database for reports and leads (server-only secret) |
| `RESEND_API_KEY`, `EMAIL_FROM` | Transactional email |
| `NEXT_PUBLIC_BOOKING_URL` | Optional booking link for high-savings users |

Database: run `supabase/schema.sql` and `supabase/leads.sql` in the Supabase SQL editor.

**Deploy:** push to GitHub, import the repo in Vercel and add the variables above. The public site address is read from Vercel automatically.

## Decisions
1. **Deterministic engine, AI only for intake.** Cost math must be auditable and cheap, so the LLM only turns text into form fields, and its output is schema-validated before use.
2. **Fixed lever order.** Pricing each lever on the state left by the previous one prevents double counting, at the cost of attribution depending on the order. A test proves the lever savings add up exactly.
3. **Official prices only, conservative choices.** Third-party price sites disagreed with official pages, so only official pages are used. DeepSeek uses peak rates, no promotional prices are included, and Groq's GPT-OSS models stand in for Llama because Llama has no public price on Groq.
4. **Supabase through its REST API with a server-only key.** No extra dependency and row-level security with no policies, so browsers cannot read or write data directly. Reports and leads are separate tables so email never touches a public report.
5. **Email limited by the free plan.** Until a domain is verified, Resend only delivers to the account owner. Leads are always stored and the report link is shown on screen if the email cannot be sent.

## Docs
ARCHITECTURE.md · TESTS.md · PROMPTS.md · PRICING_SOURCES.md · MODEL_TIERS.md · GTM.md · UNIT_ECONOMICS.md · METRICS.md · LANDING_COPY.md · BUILD_LOG.md · RETRO.md · CUSTOMER_CONVERSATIONS.md

<img width="1142" height="737" alt="image" src="https://github.com/user-attachments/assets/127f4857-7dc6-47b7-9055-bede747f4ef9" />
<img width="1162" height="907" alt="image" src="https://github.com/user-attachments/assets/0f02da47-4f4c-4979-9803-149e7ada0ff3" />
<img width="1211" height="888" alt="image" src="https://github.com/user-attachments/assets/e5910ccd-bc0d-4a35-9d4e-91ce18902526" />


