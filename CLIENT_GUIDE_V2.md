# Phase Rev — Website Guide (Version 2)

A client-facing overview of the current review build: what each page does, what is interactive vs preview-only, and how the product story is told.

**Version:** 2 (MVP review build, updated July 2026)  
**Supersedes:** [CLIENT_GUIDE_V1.md](./CLIENT_GUIDE_V1.md)  
**Technical docs:** [ARCHITECTURE.md](./ARCHITECTURE.md) · [DEVELOPMENT_LOG.md](./DEVELOPMENT_LOG.md) · [FRONTEND_BACKEND_INTEGRATION.md](./FRONTEND_BACKEND_INTEGRATION.md)

---

## What Version 2 Is

Version 2 is a **polished front-end experience** of the Phase Rev membership site. Visitors can browse the full marketing site, interact with key previews (assessment wizard, regional nutrition globe), and see a member dashboard mock.

All coach profiles, meal data, pricing, and dashboard stats are **sample content** in `src/constants/` — placeholders for layout, tone, and flow, not live business data.

### What V2 Adds Over V1

| Area | V1 | V2 |
|------|----|----|
| **Homepage assessment** | Static preview cards | **4-step interactive wizard** — height, weight, BMI, target weight, goals, activity, results |
| **Nutrition regional meals** | Meal cards only | **Interactive SVG globe** — 14 regions, country highlights, chevron navigation |
| **Brand tagline** | Holistic wellness & performance | **Rework, rebuild, recharge** |
| **Homepage order** | Pillars → Ecosystem → Assessment | Pillars → **Assessment** → Ecosystem |
| **Globe tech** | N/A | SVG + d3-geo (no WebGL / Cobe) |
| **Member preview** | N/A | Demo sign-in + blurred gates on personalized sections |

### What Is Still Not Live

| Not built yet | Meaning |
|---------------|---------|
| Production auth backend | Demo login only — see [FRONTEND_BACKEND_INTEGRATION.md](./FRONTEND_BACKEND_INTEGRATION.md) |
| Payments | Pricing CTAs lead to login or pricing, not checkout |
| Server-side data | Profile saved in browser localStorage until API connected |
| CMS / admin | Content edited in code (`src/constants/`) |
| Live coach booking | Coach pages are for trust and discovery |
| Full member app | Only `/rev/overview` is built; other sidebar items are disabled |
| Hero video asset | Code references `/herophaserev.mp4`; add file under `public/` when ready |

### Demo member (frontend validation)

| Email | Password |
|-------|------------|
| `demo@phaserev.com` | `demo1234` |

Sign in unlocks personalized nutrition dashboard, regional meal plans, assessment results, mood logging, and `/rev/overview`. Data persists in the browser until you clear localStorage.

---

## Member-only vs public content

Visitors see full marketing pages. **Personalized** sections (your macros, meal log, assessment results, mood journal, Rev dashboard) are blurred with a sign-in prompt until the demo member (or future real account) is authenticated.

| Page / section | Public | Members only |
|----------------|--------|--------------|
| Nutrition hero dashboard | Blurred preview | Live profile data |
| Regional globe | Globe + region tabs | Meal recommendations panel |
| Nutrition command center | Blurred preview | Macros, hydration, meal log |
| Homepage assessment | Steps 1–3 | Step 4 results + save |
| Mental mood tracker | Breathing exercise | Mood journal |
| `/rev/overview` | Redirect to login | Full dashboard |

Details for developers: [FRONTEND_BACKEND_INTEGRATION.md](./FRONTEND_BACKEND_INTEGRATION.md)

---

## Brand & Positioning

Phase Rev is a **performance membership** across four connected pillars — not a generic fitness app.

| Pillar | Focus |
|--------|--------|
| **Physical Performance** | Strength, conditioning, mobility |
| **Athletic Performance** | Sport-specific training and competitive edge |
| **Rev Nutrition** | Meal plans, macros, hydration, regional eating |
| **Mental Wellness** | Meditation, mood, mindfulness |

**Site tagline (navbar / preloader):** *Rework, rebuild, recharge*  
**Hero badge:** *Holistic wellness*

---

## Site-Wide Elements

### Page preloader
Branded load sequence on first visit — Phase Rev wordmark and progress bar. Gated with `sessionStorage` so it does not repeat every navigation.

### Navigation bar
Floating header with Phase Rev name, short tagline, and links: Ecosystem, Physical, Athletic, Nutrition, Mental, Coaches, Pricing.

### Footer
Pillars, Explore, and Legal link groups; decorative Phase Rev watermark with green *Rev*.

### Motion
Scroll reveals, staggered lists, page transitions, and `prefers-reduced-motion` support throughout.

### Hero video
Looping background video on homepage and pillar heroes. Requires `public/herophaserev.mp4` (or update `HERO_VIDEO_SRC` in hero components).

---

## Homepage — `/`

Section order (top to bottom):

| # | Section | What visitors see | Purpose |
|---|---------|-------------------|---------|
| 1 | **Hero** | Headline, CTAs (*Start Assessment*, *Explore pillars*), stats, video | Immediate value prop |
| 2 | **Pillars preview** | Four pillar cards with taglines and links | Full offering at a glance |
| 3 | **Assessment** | Interactive 4-step body profile wizard | Onboarding hook before ecosystem deep-dive |
| 4 | **Ecosystem interactive** | Tabbed pillar explorer with programs/features | How pillars connect |
| 5 | **Featured coaches** | Coach grid | Trust |
| 6 | **Pricing preview** | Three membership tiers | Commercial offer |
| 7 | **Community preview** | Members, groups, events | Belonging |
| 8 | **Testimonials** | Transformation stories | Social proof |
| 9 | **Final CTA** | Memberships + coaches | Conversion |

### Assessment wizard (homepage `#assessment`)

Four steps in a split panel (step rail + form):

1. **Body metrics** — height, weight, age; metric/imperial toggle; live BMI gauge  
2. **Target & direction** — target weight, delta from current, primary goal (fat loss, muscle, recomp, maintain, performance)  
3. **Training load** — weekly activity level  
4. **Your profile** — BMI summary, recommended pillar path, CTAs to pricing/coaches  

Results are **not saved** — preview only.

---

## Rev Nutrition — `/rev-nutrition`

| Section | What visitors see | Purpose |
|---------|-------------------|---------|
| **Hero** | Nutrition pillar positioning | Pillar landing |
| **Regional meals** (`#regional`) | Interactive globe + region tabs + meal recommendations | Show localization of nutrition |
| **Meal plans** | Sample meal plan cards | Macro-aware meal ideas |
| **Nutrition dashboard** | Macro rings + hydration widget | Member tracking preview |
| **Final CTA** | Plans / pillars | Conversion |

### Regional meals globe

- **14 regions** (South Asia, Mediterranean, East Asia, Americas, Middle East, Southeast Asia, Western Europe, West Africa, Latin America, East Africa, Scandinavia, Oceania, Caribbean, Korea)
- **SVG orthographic globe** with country outlines (Natural Earth via `world-atlas`)
- **Selected region** highlights matching countries in neon green (low opacity)
- **Drag to rotate**; auto-focus when switching regions
- **Chevron navigation** in region banner (prev/next with wrap-around)
- **Right panel** scrollable meal list with macros per meal

Data: `src/constants/nutrition-regions.ts` + `nutrition-region-coverage.ts`

---

## Other Public Pages (Summary)

| Route | Purpose |
|-------|---------|
| `/ecosystem` | Four-pillar journey map and connections |
| `/physical-performance` | Programs, coaches, transformations |
| `/athletic-performance` | Sport cards, psychology, elite features |
| `/mental-wellness` | Sessions, mood tracker, breathing |
| `/coaches` | Full coach profiles |
| `/pricing` | Tiers + feature comparison |
| `/login` | Auth UI only |

---

## Member Preview — `/rev/overview`

Dashboard layout with sidebar + top nav. Shows progress cards, workout summary, macros, hydration, achievements, and recent activity. Sidebar items beyond Overview are **disabled** in V2.

Legacy `/portal/*` URLs redirect to `/rev/overview`.

---

## Content Management

All marketing copy and sample data live in `src/constants/`:

| File | Contents |
|------|----------|
| `navigation.ts` | Nav, footer, `siteMeta`, feature flags |
| `hero.ts` | Homepage + pillar heroes |
| `pillars.ts` | Four pillars, programs, sports, meals |
| `nutrition-regions.ts` | Regional meals + coverage merge |
| `nutrition-region-coverage.ts` | Globe highlight clusters per region |
| `coaches.ts` | Coaches + testimonials |
| `pricing.ts` | Tiers + comparison |
| `assessment.ts` | Assessment copy, goals, activity levels |
| `dashboard.ts` | Rev overview sample data |

**Libraries:** `lib/bmi.ts` — BMI calculation helpers

**Data flow:** `constants → page.tsx → section (props) → component (props)`

---

## Design System (V2)

| Element | Choice |
|---------|--------|
| Background | Dark (`#050505` / elevated surfaces) |
| Accent | Electric blue `#446ee6` (glowy, with cyan secondary `#52b8f0`) |
| Headings | Space Grotesk |
| Body | Inter |
| Numbers / metrics | JetBrains Mono |
| Cards | Glass / elevated borders, subtle hover |

---

## Suggested Client Walkthrough

1. Homepage hero → pillars  
2. **Assessment wizard** — complete all four steps  
3. Ecosystem tabs  
4. `/rev-nutrition` → **regional globe** — switch regions, use chevrons  
5. Coaches → Pricing  
6. Login (UI only) → `/rev/overview`  

---

## Quick Reference — Routes

| URL | Page |
|-----|------|
| `/` | Homepage |
| `/ecosystem` | Ecosystem overview |
| `/physical-performance` | Physical pillar |
| `/athletic-performance` | Athletic pillar |
| `/rev-nutrition` | Nutrition pillar (+ regional globe) |
| `/mental-wellness` | Mental pillar |
| `/coaches` | Coaches |
| `/pricing` | Pricing |
| `/login` | Login (no backend) |
| `/rev/overview` | Member dashboard preview |

---

*Version 2 reflects the codebase as of July 2026. For iteration history and debugging, see [DEVELOPMENT_LOG.md](./DEVELOPMENT_LOG.md).*
