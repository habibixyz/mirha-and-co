# Mirha & Co.

> **Climate-calibrated skincare intelligence & B2B personalization API** — built with Next.js 16, Google Gemini, PostgreSQL, Upstash Redis, and a headless B2B partner widget.

**Live site:** [mirhaandco.com](https://www.mirhaandco.com) · **Stack:** Next.js 16 · Prisma · PostgreSQL · Upstash Redis · Google Gemini · Supabase Storage · Vercel

> **Proprietary & All Rights Reserved:** Copyright © 2026 **Mirha & Co.** This repository is made visible strictly for portfolio/engineering review. **No license is granted** to copy, clone, redistribute, white-label, or commercially use this codebase, brand name, design system, editorial content, or diagnostic engines without written permission. See [`LICENSE`](LICENSE).

---

## What is Mirha & Co?

Mirha & Co. is a **100% free consumer skincare intelligence platform** paired with **B2B D2C sponsorships (`/collab`)** and an **embeddable recommendation widget & API (`/b2b`)**:

- **AI Face & Barrier Skin Scanner (`/tools/analysis` & `/dashboard/analysis`):** Powered by Google Gemini Vision — analyzes moisture barrier strength, congestion, redness, and oil levels (**1 free scan every 7 days** per signed-in account, unlimited for admins).
- **Climate Routine Builder (`/tools/routine`):** Generates AM/PM routines calibrated to real-time city temperature, humidity, UV index, and tap water hardness.
- **Ingredient Conflict & Sensitivity Checker (`/tools/ingredients` & `/dashboard/conflicts`):** Audits Retinol, Vitamin C, AHAs, BHAs, and Niacinamide before layering.
- **Hard Water Hair & Scalp Audit (`/tools/hard-water` & `/water-quality/[city]`):** City-level TDS/calcium/magnesium risk scores across 60+ Indian and global cities.
- **D2C Brand Collabs & Media Kit (`/collab`):** Vetted guide inclusions, homepage banners, and sponsored tool placements (`mirhalabs@gmail.com`).
- **Headless B2B API & Widget (`/b2b` & `/api/v1/*`):** Drop-in JS routine widget and quota-metered recommendation API for Shopify and D2C beauty brands.
- **Editorial Skincare Journal (`/blog`):** 135+ science-backed guides with dark/light mode, regional currency adaptation, and Supabase CDN assets.

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                      Vercel (Next.js 16)                     │
│  ┌────────────────┐   ┌─────────────────┐   ┌────────────┐  │
│  │ (marketing)/   │   │   (saas)/        │   │  api/      │  │
│  │ Blog, Shop,    │   │  Dashboard,      │   │  REST, AI  │  │
│  │ Tools, Collab, │   │  Journal, Auth,  │   │  & B2B v1  │  │
│  │ B2B, Contact   │   │  Weekly Scanner  │   │            │  │
│  └────────────────┘   └─────────────────┘   └────────────┘  │
└─────────────────────────────────────────────────────────────┘
           │                    │                   │
    ┌──────▼──────┐    ┌────────▼──────┐   ┌───────▼──────┐
    │ PostgreSQL  │    │ Google Gemini │   │ Upstash Redis│
    │  (Prisma)   │    │  + Vercel AI  │   │ + Resend /   │
    │             │    │     SDK       │   │   Supabase   │
    └─────────────┘    └───────────────┘   └──────────────┘
```

---

## Tech Stack

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| Next.js | 16.4.x (App Router + Turbopack) | Full-stack React framework with SSR/SSG/ISR |
| React | 19.2 | UI component library |
| TypeScript | 5.x | Type safety across the codebase |
| Framer Motion | 12.x | Micro-animations and page transitions |
| Three.js + R3F | 0.184 / 9.x | 3D molecule animations |
| Lucide React | 1.8 | Icon library |
| Custom CSS + Tailwind v4 | — | Warm editorial design system with dark/light mode |

### Backend, Data & Caching
| Technology | Purpose |
|---|---|
| Next.js Server Actions & Route Handlers | Auth flows, dashboard mutations, B2B API, webhooks |
| Prisma ORM (`5.22`) + PostgreSQL | Type-safe queries and versioned migrations |
| Upstash Redis (`@upstash/redis`) | 7-day skin scan cooldowns, caching, and rate limiting |
| Supabase Storage | Permanent public CDN for blog & editorial image assets |
| Zod (`4.x`) | Runtime input validation |

### AI & Machine Learning
| Service | Purpose |
|---|---|
| Google Gemini (`@google/generative-ai`) | Skin photo analysis (`gemini` vision) & catalog/weather agents |
| Vercel AI SDK (`ai` + `@ai-sdk/google`) | Streaming AI skincare consultant via `/api/chat` |

### Payments & B2B
| Provider | Purpose |
|---|---|
| Razorpay & Dodo Payments | B2B API plan checkouts & legacy subscription webhook support |
| Resend | Transactional emails (welcome, password reset, B2B onboarding, newsletters) |

### Infrastructure
| Service | Purpose |
|---|---|
| Vercel | Production hosting (`images: { unoptimized: true }`, ISR caching) |
| GitHub + GitLab | Dual-remote release workflow |
| Vercel Analytics + Speed Insights | Visitor analytics and Core Web Vitals |

---

## Project Structure

```bash
mirha-and-co/
├── .agents/                    # Developer guidelines & AI agent workspace rules
│   └── AGENTS.md               # DB safety, auth, B2B API, image CDN & release branch rules
├── proxy.ts                    # Route protection for /dashboard/:path* & geo-currency cookie
│
├── app/
│   ├── (marketing)/            # Public pages (ISR cached where appropriate)
│   │   ├── page.tsx            # Homepage — hero scanner preview, rituals, shop, city guides
│   │   ├── blog/               # 135+ editorial posts, categories & search
│   │   ├── collab/             # Media Kit & D2C sponsorship rate card
│   │   ├── b2b/                # Simplified B2B widget & API landing page
│   │   ├── k-beauty/           # Curated K-Beauty collection
│   │   ├── mens-grooming/      # Men's grooming collection
│   │   ├── makeup/             # Batch code & makeup lab
│   │   ├── tools/
│   │   │   ├── analysis/       # Free Weekly AI Skin Scan (1 scan / 7 days, login required)
│   │   │   ├── routine/        # Climate Routine Builder (3-step quiz)
│   │   │   ├── ingredients/    # Ingredient Conflict & Safety Checker
│   │   │   ├── dupes/          # Luxury Skincare Dupe Finder
│   │   │   └── hard-water/     # City-level water hardness & damage calculator
│   │   ├── water-quality/[city]/ # Programmatic water quality pages (60+ cities)
│   │   ├── product/[asin]/     # Product detail pages
│   │   └── about/, contact/, privacy/, terms/, refunds/
│   │
│   ├── (saas)/                 # Protected member portal (auth required)
│   │   ├── login/, register/, forgot-password/, reset-password/
│   │   ├── actions.ts          # Server Actions (auth, routines, journal, RAG consultant)
│   │   └── dashboard/
│   │       ├── page.tsx        # Dashboard home (components/DashboardClient.tsx)
│   │       ├── search/         # AI product search ("Ask Mirha")
│   │       ├── analysis/       # Skin photo upload + AI face analysis (weekly limit)
│   │       ├── routines/       # Saved AM/PM routine tracker
│   │       ├── journal/        # Skin journal with AI trend analysis
│   │       └── conflicts/      # Cross-product conflict checker + sensitivity profile
│   │
│   └── api/
│       ├── analysis/           # AI face scan endpoint (auth, SSRF guard, 7-day Redis+DB cap)
│       ├── chat/               # Streaming AI chat (Vercel AI SDK + Gemini)
│       ├── auth/               # Google OAuth & session endpoints
│       ├── agents/             # catalog-audit, concierge, weather-guard cron/agents
│       ├── v1/                 # Public B2B REST API (health, recommend, widget, catalog, analytics)
│       └── webhooks/           # Razorpay, Dodo Payments, Paddle webhooks
│
├── components/                 # Reusable UI components
│   ├── SiteHeader.tsx          # Global nav, dark/light toggle & 60fps mobile drawer
│   ├── BeautyAmbientBg.tsx     # Zero-JS subtle beauty SVG background layer
│   ├── FaceScannerUI.tsx       # Hero AI skin scanner preview
│   ├── DashboardClient.tsx     # Primary /dashboard UI
│   ├── RoutineQuiz.tsx         # Climate-synced routine builder
│   ├── BlogFooterTools.tsx     # In-post tool CTA widgets
│   ├── RegionalGuidesSelector.tsx # India & Global city × concern selector
│   └── ThemeProvider.tsx       # Dark/light mode context
│
├── lib/                        # Core business logic & catalogs
│   ├── auth.ts                 # bcrypt + legacy SHA-256 fallback verification
│   ├── b2bAuth.ts              # B2B API key, origin-lock & rate-limit validation
│   ├── routineEngine.ts        # B2B skincare recommendation engine
│   ├── geocoding.ts            # Live city climate/water resolution
│   ├── posts.ts                # Blog registry, ordering & thumbnail mapping
│   ├── high-intent-posts.ts    # Editorial posts with affiliate ASINs
│   ├── programmatic-posts.ts   # City × concern programmatic pages
│   ├── products.ts             # Affiliate product catalog
│   ├── prisma.ts               # Prisma client singleton
│   └── redis.ts                # Upstash Redis helper
│
├── prisma/                     # schema.prisma & versioned migrations
├── scripts/                    # Maintenance & Supabase upload utilities
└── tests/
    └── auth.smoke.mjs          # Auth smoke test (bcrypt + legacy SHA-256)
```

---

## B2B API — `/api/v1/*`

Mirha & Co. exposes a public REST API and embeddable JavaScript widget for partner D2C stores.

| Method | Route | Description |
|---|---|---|
| `GET` | `/api/v1/health` | Health ping for uptime monitoring |
| `POST` | `/api/v1/recommend` | Climate-calibrated routine recommendations + quota enforcement |
| `GET` | `/api/v1/widget` | Embeddable JavaScript widget |
| `GET` | `/api/v1/catalog` | Curated product catalog |
| `GET` | `/api/v1/analytics` | Partner usage analytics |

### Request Example
```bash
curl -X POST https://www.mirhaandco.com/api/v1/recommend \
  -H "Content-Type: application/json" \
  -d '{"apiKey":"b2b_trial_key","skinType":"oily","mainConcern":"acne","city":"Mumbai","country":"IN"}'
```
*(Note: `b2b_trial_key` is origin-restricted for browser requests to Mirha & Co. / localhost.)*

---

## Authentication & Security

- **Passwords:** **bcrypt** (10 rounds) for new users, with legacy **SHA-256** fallback preserved in `lib/auth.ts` so pre-migration accounts never get locked out.
- **Sessions:** Server-managed `Session` records in PostgreSQL (not stateless JWT cookies).
- **AI Scanner Protection:** `/api/analysis` enforces authentication (`401`) before body parsing, SSRF private-IP filtering, and a 7-day free scan limit per account & IP (`429`), with unlimited bypass reserved for `user.isAdmin`.
- **Smoke Tests:** Run `npm run test:auth` (`6 passed, 0 failed`) before committing auth changes.

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables (.env)
# DATABASE_URL, DIRECT_URL, JWT_SECRET, GEMINI_API_KEY, RESEND_API_KEY, UPSTASH_REDIS_*, SUPABASE_*

# 3. Run database migrations & generate Prisma client
npx prisma migrate dev
npx prisma generate

# 4. Start dev server (clear stale Turbopack cache first when testing /api/v1/*)
Remove-Item -Recurse -Force .next/dev -ErrorAction SilentlyContinue
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Verification & Deployment

```bash
# Type-check
npx tsc --noEmit

# Auth smoke tests (must pass 6/6)
npm run test:auth

# Production migrations (never use prisma db push on production)
npx prisma migrate deploy
```

See [`.agents/AGENTS.md`](.agents/AGENTS.md) for release branch isolation, Supabase CDN image rules, and workspace guardrails.

---

## Contact

- **Brand Collabs & Support:** `mirhalabs@gmail.com`
- **Founder:** `tanizcoldz@gmail.com`

---

## License & Brand Protection

**Copyright © 2026 Mirha & Co. — All Rights Reserved.**

This codebase, including the **Mirha & Co.** brand identity, UI/UX design, diagnostic algorithms, B2B API, editorial guides, and database schemas, is **proprietary and confidential**. Unauthorized copying, forking for commercial use, cloning, scraping, or redistribution is strictly prohibited. See [`LICENSE`](LICENSE) for full terms.

---

*Mirha & Co. — Because most skincare problems are not product problems. They're understanding problems.*
