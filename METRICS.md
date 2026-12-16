# Metrics — TokenTrim

## North Star
**Qualified leads per week**: saved reports showing over $1,000/month in savings. A lead-generation tool used a few times a year should be measured by useful leads, not daily users, and this metric ties directly to Meterline's revenue.

## Three input metrics
1. **Report completion rate** (visits → finished report): shows whether the form and the AI intake are easy enough.
2. **Share rate** (reports whose public link gets opened by someone else): measures the growth loop.
3. **High-savings share** (reports over $1,000/month): shows whether we attract the right audience.

## Instrument first
Events: `visit`, `intake_used`, `intake_fallback`, `report_calculated`, `email_saved`, `share_link_opened`, `call_clicked`. Without these, no decision can be made. Also log AI fallback rate and LLM cost per report.

## What would make me change direction
- Under 5% of reports show over $1,000/month in savings after the first 500: the audience is wrong, so I would aim at larger teams.
- Under 10% of high-savings users click the call button: the Meterline offer or trust signals are weak.
- AI fallback rate above 30%: fix the intake before promoting.
