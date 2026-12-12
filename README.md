# IdeaScore — Validate a digital product idea before building

IdeaScore is a lightweight, browser-based idea-validation tool for Arabic- and French-speaking founders. It asks for a product idea and produces a **heuristic first-pass assessment** with a score and six structured sections.

> **Important:** this is a rules-based helper, not an AI market-research engine. Its score is directional only; it does not use live market data, customer interviews, or verified competitor pricing. Never present its score as a guarantee of demand or revenue.

## Current implementation

- Static HTML/CSS/JavaScript; no server or API key required.
- Arabic-first interface with a basic Arabic/French toggle.
- Rules-based audience/problem/differentiation prompts.
- Browser print-to-PDF export (uses the browser's font engine so Arabic can render).
- Optional Payhip checkout link. The link remains hidden until a real product URL is configured.

## Run locally

Open `index.html` in a modern browser. The page loads Tailwind, fonts, and jsPDF-related assets from CDNs, so an internet connection is needed for the full styling. The report export uses the browser's print dialog: choose **Save as PDF**.

## Configure a real paid offer

1. Create and publish the paid digital product in your own Payhip account.
2. Upload a complete deliverable (not a placeholder). Suggested offer: **Personalized Idea Validation Pack** containing:
   - a detailed SWOT and risk review;
   - a customer interview script (10 questions);
   - a competitor/alternative research worksheet;
   - a 30-day validation plan with measurable milestones;
   - three positioning options and five organic marketing experiments.
3. Copy the published product URL. It must have the form `https://payhip.com/b/PRODUCTCODE`.
4. In `script.js`, set `PAYHIP_PRODUCT_URL` to that exact URL and commit the change.
5. Test the checkout link and the delivery file in a logged-out browser before sharing it.

**No checkout is active by default.** No payment account, product, or sale is created by this repository. Do not add payment credentials or API secrets to client-side code.

## Deployment

Use a static hosting provider whose terms explicitly permit the intended commercial use. GitHub Pages is suitable for project documentation and demos, but GitHub states it is not intended as free hosting for a commercial online business, ecommerce site, or commercial SaaS. See the official [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).

For a production checkout, use Payhip's hosted checkout; do not collect card details on this static page. A static deployment alone does not configure payments.

## Privacy and security

- The current app processes the idea in the visitor's browser and does not need to transmit it to a server.
- Do not add analytics or persistence without a clear privacy notice.
- Keep provider secrets on a server-side environment only; never embed them in `script.js`.

## Repository

https://github.com/haidakhalid78-glitch/Idea-score
