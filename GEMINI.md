# Veave Product Positioning, Unslop & Onboarding Guardrails

1. **Complete Business OS Positioning (Feature-First, No Tech-Stack Jargon):**
   - Always represent Veave across all four pillars using feature names rather than underlying infrastructure/tech-stack names:
     1. **Storefront & Brand:** Visual Website Builder, 12 Themes, Custom Domains, Category Price Estimator, Live Google Reviews.
     2. **CRM & Sales Pipeline:** Inbound Leads, Customer Directory, Calendar & Video Appointments, Sales Opportunities, Counter-Proposals & Quotes.
     3. **Orders & Operations:** Order Intake, Configurable Workflows, Visual Business & Floor Plan Board, Kanban Tasks, and Sequential Checkpoints. (Do not market "Role workspaces" or "12-Module Custom Role Permission Matrix".)
     4. **Financials, Team & Governance:** Financial Records & Payroll Ledger, Real-Time Team Chat, Private Document Vault (never display "Cloudflare R2" in customer-facing copy), Client Mobile App, and Two-Step Account Security, Audit Logs & Subscription Billing (never expose "Paddle" or "RFC" tech-stack names as feature titles).

2. **Conversion CTAs, Multi-Page Navigation & Onboarding Invariant:**
   - Never add `"Book factory walkthrough"` or `"Book Demo"` primary CTAs.
   - All public navigation and page links (`/login`, `/signup`, `/pricing`, `/features`, `/workflows`, `/tools`, `/integrations`, `/contact`) must navigate as distinct multi-page browser loads (`<a href="...">`), not SPA transitions.
   - Free tools (`/tools`) must be presented as **Upcoming Features (Coming Soon)**.
   - Official contact emails: `info@systemic.pk`, `contact@systemic.pk`, `support@systemic.pk`, and Co-Founders `arsalan@systemic.pk` & `zohiab@systemic.pk` (`zohaib@systemic.pk`).

3. **Subscription Billing & Trial Checkout Everywhere:**
   - Never hardcode fake pricing tiers (e.g., `$149 / $349 / $799` or "No credit card required").
   - Always fetch live commercial plans (`BASE`, `PROFESSIONAL`, `ENTERPRISE`) from `GET /api/billing/public-plans` and `GET /api/billing/public-config`, support Monthly/Annual toggles and regional overrides (`PK` vs Global USD), and use the checkout SDK (`PricePreview` and `Checkout.open` + `/api/public/onboarding/checkout-complete`) for 14-day `$0.00` card-authorized trial onboarding.

4. **Unslop Craft Rules:**
   - No floating cards with infinite bounce loops (`repeat: Infinity`), no hallucinated widget labels, no radial color-blob clutter, and no borrowed automotive icons. Use real Veave interface previews, sentence-case labels, tabular numerals, and a single consistent Lucide 1.5px stroke icon set.
