<div align="center">

# Australian Custom Boxes

**Custom Printed Packaging Made in Australia — From 50 Units, Delivered Free Australia-Wide**

[![Website](https://img.shields.io/badge/Website-australiancustomboxes.com.au-041F49?style=for-the-badge)](https://australiancustomboxes.com.au/)
[![Next.js](https://img.shields.io/badge/Next.js-16.4.5-000000?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

*Packaging built for Australian cafes, bakeries, ecommerce stores, retail brands, cosmetics labels, and corporate gifting — operating out of Melbourne, VIC since 2019.*

</div>

---

## Why Australian Custom Boxes Wins Customers

Most packaging suppliers push offshore MOQs of 300–1,000+ units, hide setup fees, and stretch lead times to weeks. **Australian Custom Boxes** removes those barriers so growing Australian brands and established teams get consistent print quality without the guesswork:

| Brand Promise | What Customers Get |
| :--- | :--- |
| **50-Unit Minimum** | Order from **50 units** across every box style, paper bag, and packaging accessory. |
| **8–10 Business Day Turnaround** | Fast local production after proof approval, shipped with tracked couriers. |
| **Free Australia-Wide Shipping** | Free delivery on every order across metro and regional Australia — no minimum spend. |
| **2-Hour Quote Reply** | Tailored pricing across multiple quantity tiers within **2 working hours** (Mon–Fri, AEST/AEDT). |
| **Zero Risk Before Print** | Free custom dieline, free digital proof & 3D mockup view, and free physical sample (customer covers sample postage only). |
| **Food-Safe & Recyclable Options** | Unbleached kraft, kerbside-recyclable paperboard & corrugated board, plus **PFAS-free** grease-resistant food-grade options compliant with FSANZ Standard 3.2.2. |
| **Transparent Pricing** | Prices listed in AUD (GST inclusive) with zero hidden die or plate setup fees. |

---

## Product Catalogue Architecture

The storefront presents **82 dedicated commercial landing pages** structured across **11 high-intent packaging categories** and **71 custom packaging products**:

- **Custom Mailer Boxes (7 styles)** — E-flute & B-flute corrugated mailers sized to cut Australia Post cubic weight (`$1.65+` at 1,000+ / `$325.00` from 50 units).
- **Custom Food Boxes (11 styles)** — Burger, pizza, fries, popcorn, sandwich, tea, coffee, fried chicken & food papers (`$0.38+`).
- **Custom Bakery Boxes (8 styles)** — Windowed cake, cupcake, donut, cookie, chocolate & pastry cartons (`$0.50+`).
- **Custom Candle Boxes (5 styles)** — Jar, pillar, votive, rigid gift & protective corrugated shippers (`$0.55+`).
- **Custom Retail Boxes (6 styles)** — Toy, game, display, gable, CBD oil & tissue boxes (`$0.55+`).
- **Custom Rigid Boxes (6 styles)** — Magnetic closure, sliding drawer, collapsible, presentation, match & lid-and-base boxes (`$1.95+`).
- **Custom Cosmetics Boxes (7 styles)** — Skincare, soap, perfume, lipstick, bath bomb, hair extension & foundation cartons (`$0.55+`).
- **Custom Folding Cartons (7 styles)** — 250–400 gsm SBS & kraft tuck, auto-lock, six-corner, hang-tab & hexagon cartons (`$0.55+`).
- **Custom Gift Boxes (3 styles)** — Corporate, Christmas & subscription packaging built for Aussie retail peaks (`$1.65+`).
- **Packaging Accessories (4 styles)** — Custom butter paper, parchment paper, stickers & tissue paper (`$0.12+`).
- **Custom Paper Bags (7 styles)** — Luxury, twisted-handle, retail, gift & greaseproof takeaway bags (`$0.18+`).

---

## Conversion, SEO & AI Search Readiness

This codebase is engineered as a **conversion-first static web platform** built for both traditional search rankings (Google/Bing) and generative AI search visibility (ChatGPT Search, Perplexity, Claude, Gemini):

- **97 Canonical Indexable URLs in `sitemap.xml`**: Clean, deduplicated XML sitemap covering the homepage, core conversion/about/contact/policy routes, 7 buyer resource guides (`/how-it-works/`, `/free-sample/`, `/materials-and-sustainability/`, `/artwork-guidelines/`, `/industries/`, `/testimonials/`, `/faq/`), 11 category guides, and 71 product pages.
- **SEO & AI-Crawler `robots.txt`**: Unblocks static rendering bundles (`/_next/static/`), restricts admin/private/conversion-thank-you paths, welcomes major search and AI bots (`Googlebot`, `Bingbot`, `OAI-SearchBot`, `GPTBot`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`), and directly references both `/sitemap.xml` and `/llms.txt`.
- **LLM Context & Pricing Markdown**: Includes `/llms.txt` and `/pricing.md` at the root so AI assistants cite accurate Australian starting prices, 50-unit MOQs, turnaround times, and verified canonical product URLs.
- **Rich Structured Data (JSON-LD)**: `Product`, `Offer`, `FAQPage`, and `BreadcrumbList` schemas embedded on category, guide, and product pages.
- **High-Converting Quote Funnels**: Multi-point quote intake forms (`Get a Quote`, `Contact Us`, product quick-quote modals) with anti-bot protection, input sanitization, Zod schema validation, and `/thank-you/` conversion tracking (`noindex`).
- **Security Hardening**: Static security headers (`public/_headers`) + automated Vitest security checks covering sanitization, anti-bot guards, validation rules, and sitemap integrity.

---

## Tech Stack

- **Framework**: Next.js `16.4.5` (App Router, Turbopack, `output: "export"` — 238 pre-rendered static pages)
- **UI & Styling**: React `19`, TypeScript `5`, Tailwind CSS `v4`, `lucide-react`
- **Security & Validation**: `zod`, `isomorphic-dompurify`
- **Testing**: `vitest`

---

## Project Structure

```text
├── public/
│   ├── _headers              # Static security headers (HSTS, X-Frame-Options, etc.)
│   ├── llms.txt              # LLM-readable brand, pricing & canonical catalog directory
│   ├── pricing.md            # Full AUD pricing tables across 11 categories & 71 products
│   └── images/               # Optimised WebP product, category, hero & brand imagery
├── src/
│   ├── app/
│   │   ├── [slug]/           # Pre-rendered category, product & resource guide pages
│   │   ├── about-us/         # Brand story, Melbourne workshop & capabilities
│   │   ├── contact-us/       # Contact form, interactive map & 2-hour response promise
│   │   ├── get-a-quote/      # Dedicated quote request landing page
│   │   ├── thank-you/        # Post-submission confirmation funnel (noindex)
│   │   ├── privacy-policy/   # Australian Privacy Principles compliant policy
│   │   ├── return-policy/    # Custom print defect & reprint policy (+ /returns)
│   │   ├── shipping-policy/  # Free Australia-wide shipping guide (+ /shipping-delivery)
│   │   ├── terms-and-conditions/
│   │   ├── not-found.tsx     # Branded 404 recovery experience with packaging CTA
│   │   ├── robots.txt        # Search & AI crawler directives referencing sitemap + llms.txt
│   │   └── sitemap.ts        # Canonical 97-URL XML sitemap generator
│   ├── components/           # Modular UI sections (home, category, product, contact, policy)
│   └── config/               # Source-of-truth pricing, content, routes & navigation configs
└── tests/
    └── security/             # Anti-bot, sanitization, validation & sitemap integrity tests
```

---

## Local Development & Verification

Install dependencies and start the local development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Quality Checks

```bash
npm run lint        # ESLint code quality checks
npx tsc --noEmit    # Strict TypeScript type checking
npm test            # Vitest security & sitemap integrity suite
npm run build       # Full Next.js static export build to /out
```

---

<div align="center">

**Australian Custom Boxes** · Melbourne, VIC, Australia · [info@australiancustomboxes.com.au](mailto:info@australiancustomboxes.com.au)

</div>
