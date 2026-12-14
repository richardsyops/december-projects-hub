# December Product Lab

A browser-only product hub with seven interactive workspaces. No backend, account system, database, or application API is required. Records are stored in the current browser with `localStorage`.

## Run locally

```bash
npm install
npm run dev
```

Open the Vite URL printed in the terminal. The app is also a static site and can be deployed to GitHub Pages, Vercel, or Netlify.

## Workspaces

- **GATHER** — create events, manage guests and RSVP state, create group polls and vote.
- **MyYear** — capture dated memories and milestone tags, then open a year-in-review summary.
- **SpendWise** — record Naira income and expenses, calculate cash flow, and review category budget indicators.
- **CreatorHub** — manage tasks through Ideas, In Progress, and Ready, with due dates and deliverable checklists.
- **QueueLess** — issue local tickets, calculate position and estimated wait, and call the next ticket.
- **SkillForge** — create learning tracks, track project checklist completion, and print a proof card.
- **CivicPulse** — report neighbourhood issues, update status, toggle support votes, and add comments.

The Hub directory shows live local record counts and SpendWise balance. Export / Import JSON and Reset Demo controls are available from the workspace toolbar.

## Verification

```bash
npm run typecheck
npm test -- --run
npm run build
npx playwright install chromium
npm run e2e
```

Vitest covers seeded local persistence, Naira balance math, queue counts, reset behavior and directory filtering. Playwright covers the Hub and seven product routes, create/edit/reload flows, theme switching and a mobile viewport. GitHub Actions runs the same checks on pushes and pull requests.

## Data and privacy boundaries

- All records remain in the browser's localStorage for this site and device.
- JSON export/import is the backup and transfer mechanism; no cloud sync or shared user accounts exist.
- Queue tickets, RSVP tallies, community votes and comments are local simulations, not connected to real service providers or municipal systems.
- The current budget categories are sample indicators; edit and extend them as the SpendWise budgeting model is developed.
