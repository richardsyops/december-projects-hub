# December Projects Hub

A central index for the December 2026 product collection.

## Projects
| Product | Repository | Purpose |
|---|---|---|
| GATHER | gather-platform- | Social planning and experiences |
| MyYear | myyear-recap | Personal annual memory recaps |
| SpendWise | spendwise-finance | Personal budgeting |
| CreatorHub | creatorhub-studio | Creator campaign workspace |
| QueueLess | queueless-platform | Appointment and queue management |
| SkillForge | skillforge-learning | Project-based learning |
| CivicPulse | civicpulse-platform | Local community information |

## Hub responsibilities
- Explain the collection and link to each product.
- Show product status: planning, building, testing, live.
- Link to public demos and documentation when available.
- Present screenshots, technology choices and architecture notes.
- Never claim a product is live or feature-complete until verified.

## Portfolio quality bar
Each project must have a product brief, architecture notes, setup instructions, environment variable example without secrets, automated checks, accessible responsive UI, security review and deployment instructions.

## Collection-wide engineering rules
- Each product remains independently deployable.
- Use feature branches; do not develop directly on main.
- Keep secrets out of Git and rotate any accidentally exposed credentials.
- Prefer shared conventions, not a shared runtime dependency between unrelated products.
- Test critical user journeys and tenant/privacy boundaries.
- Document third-party services, free-tier limits and expected operating costs.

## Delivery strategy
Build and validate one vertical slice per product. GATHER and QueueLess are the primary deep-engineering products; the remaining projects proceed with smaller, independently useful MVPs. Do not label all seven as production-ready until each passes its own acceptance criteria.
