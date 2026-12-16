# Unit Economics — TokenTrim

All numbers below are **assumptions**, chosen to be easy to challenge.

## What a converted customer is worth
- Average converted customer: **$8,000/month at list price** of LLM spend moved to Meterline.
- Meterline sells at 20% off list: customer pays **$6,400/month** = $76,800/year (contract revenue).
- Assume Meterline buys committed capacity at 30% off list: gross margin = (0.80 − 0.70) / 0.80 = **12.5%**.
- Gross profit: $6,400 × 12.5% = **$800/month = $9,600/year**.
- Assume 18-month average life: **LTV ≈ $14,400** gross profit.

## Funnel (per 1,000 visitors)
| Step | Rate | Count |
|---|---|---|
| Visitor → completed report | 30% | 300 |
| Report → savings over $1,000/month | 10% | 30 |
| High-savings → call booked | 20% | 6 |
| Call → paying customer | 20% | 1.2 |

So 1,000 visitors ≈ 1.2 customers ≈ **$17,300 LTV**.

## CAC per channel (founder time at $50/hour)
- **Show HN / Reddit threads:** about 20 hours = $1,000 per launch, assuming 1,000 visitors → **$830 per customer**.
- **X teardown reports:** 10 hours for 300 visitors (0.36 customers) → **$1,400 per customer**.
- **DMs to 30 founders:** 8 hours = $400 for about 0.5 customers → **$800 per customer**.
- **Newsletter pitch (free):** 3 hours = $150 for about 500 visitors (0.6 customers) → **$250 per customer**.
LTV:CAC is above 10 on every channel, but the sample is tiny, so treat it as a hypothesis.

## Conversion needed to be profitable
A $14,400 LTV supports a CAC up to about $4,800 for a 3:1 ratio. At $1,000 per 1,000 visitors, the funnel only needs **0.2 customers per 1,000 visitors**, one sixth of my assumption, to stay profitable.

## What must be true for $1M ARR in 18 months
ARR here means contract revenue. $1M ÷ $76,800 ≈ **13 customers**.
- At my funnel rate, that needs about 11,000 visitors in total.
- If the funnel is 5x worse (0.24 customers per 1,000 visitors), it needs about 54,000 visitors.
- The binding constraint is not traffic. It is whether **real teams with over $5k/month spend** use the tool, whether they **trust** the savings, and whether Meterline can really buy capacity 30% below list. If wholesale discounts are only 15%, margin drops to about 6% and the whole model halves.
