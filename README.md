# TokenTrim

TokenTrim is a free web app that turns a description of an LLM workload into a sourced cost breakdown and a list of cheaper options. It is for engineers and founders who want to cut their API bill, and it also generates leads for Meterline (fictional).

**Live demo:** TODO  ·  **Demo video:** TODO  ·  **Screenshots:** TODO (add 3+)

## Quick start
```
npm install
npm test
npm run dev
```
Environment variables go in `.env.local` (see `.env.example`): `LLM_PROVIDER`, `LLM_API_KEY`, `INTAKE_MODEL`, `DAILY_CAP_USD`, `INTAKE_COST_PER_CALL_USD`. Without them the AI intake is off and the manual form still works. Deploy: push to GitHub and import the repo into Vercel with the same variables.

## Decisions
1. **Deterministic cost engine, AI only for intake:** results must be auditable and cheap; an LLM would add error and cost.
2. **Fixed lever order:** pricing each lever on the previous state avoids double counting at the cost of order-dependent attribution.
3. **In-memory rate limiting and spend cap:** simple and free, but approximate across serverless instances; documented limit.
4. **Form state in localStorage:** no login needed, but state does not follow the user across devices.
5. **Free-tier LLM provider (Groq):** zero cost for the project, but depends on free-tier limits and model availability.

Docs: ARCHITECTURE.md · TESTS.md · PROMPTS.md · GTM.md · UNIT_ECONOMICS.md · METRICS.md · LANDING_COPY.md
