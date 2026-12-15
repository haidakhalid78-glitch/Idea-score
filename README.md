# IdeaScore — Validate a digital product idea before building

IdeaScore is a lightweight, browser-based idea-validation tool for Arabic- and French-speaking founders. It produces a **rules-based first-pass assessment** with a score and six structured sections.

> **Honest limitation:** the score is heuristic, not a market-research result. It does not use live demand data, customer interviews, verified competitor pricing, or an AI model. Treat it as a thinking aid, not proof that an idea will sell.

## Free product

- Static HTML/CSS/JavaScript; no server or API key.
- Arabic-first interface with a French toggle.
- Six prompts covering audience, problem, willingness to pay, alternatives, differentiation, and purchase objections.
- Browser print-to-PDF export.
- The visitor's idea is processed in the browser; no account is required.

## Paid service — manual fulfillment

The paid CTA leads to `payment.html` and a fixed **18 EUR PayPal checkout**:
https://www.paypal.com/ncp/payment/AXM8E7NNWD57Y

The paid offer is a personalized validation report and action plan. Before accepting orders, the seller must be ready to deliver a real report containing:
- a structured SWOT and key risks;
- 10 customer interview questions;
- a competitor/alternative research worksheet with dated sources;
- a 30-day validation plan and measurable milestones;
- three positioning options and five organic marketing experiments.

**Fulfillment is manual.** The current repository does not automatically receive PayPal webhooks, collect a buyer's brief, or deliver a PDF. Verify the payment in PayPal, agree the scope and delivery deadline with the buyer, then prepare and send the report. Do not claim instant or automated delivery. If no reliable customer contact and delivery process is available, temporarily disable the paid CTA rather than take an order you cannot fulfill.

The 18 EUR checkout is a fixed euro amount; it is not a guaranteed exact 199 MAD conversion. Show the PayPal amount and currency clearly before purchase.

## Deployment

Deploy the static files to a host whose current terms allow the intended commercial use. Confirm the live deployment after every change. GitHub Pages is not intended as free hosting for a commercial online business, ecommerce site, or commercial SaaS; see the official [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).

## Privacy and security

- Do not add analytics or persistence without a clear privacy notice.
- Do not embed payment credentials, API keys, or private tokens in browser code.
- Use a hosted checkout; never collect card details on this static page.

## Revenue status

A checkout link in source code is not proof of a live deployment, a completed order, or received revenue. Confirm deployment, test the customer journey, verify actual PayPal receipts, and track completed deliveries separately.

## Repository

https://github.com/haidakhalid78-glitch/Idea-score
