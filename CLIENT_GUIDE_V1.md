# Phase Rev — Website Guide (Version 1)

> **Superseded by [CLIENT_GUIDE_V2.md](./CLIENT_GUIDE_V2.md)** — kept for historical reference. V2 covers the interactive assessment wizard, regional SVG globe, updated tagline, and homepage section order.

A client-facing overview of what has been built, what each page and section is for, and how the pieces fit together.

**Version:** 1 (MVP review build)  
**Purpose of V1:** Present the Phase Rev brand, explain the four-pillar wellness membership, and give visitors a realistic preview of the public site and member experience — before backend, payments, or live data are connected.

---

## What Version 1 Is

Version 1 is a **complete front-end experience** of the Phase Rev website. It includes:

- A polished marketing site visitors can browse
- Dedicated pages for each wellness pillar
- Membership pricing and coach discovery
- A preview of what members see after signing in

All text, numbers, coach profiles, meal plans, and dashboard stats are **sample content** stored in the project. They are placeholders meant to show layout, tone, and user flow — not live business data yet.

### What Version 1 Does Not Include (Yet)

| Not in V1 | What that means for now |
|-----------|-------------------------|
| User accounts / login backend | The login page is visual only — buttons do not authenticate |
| Payments | Pricing CTAs lead to login, not a checkout |
| Real assessment engine | The assessment section previews the concept; it does not save answers |
| Admin panel | Content is edited in code, not through a CMS |
| Live coach booking | Coach pages are for discovery and trust-building |
| Full member app | Only the dashboard **Overview** screen is built; other sidebar items are disabled previews |

---

## The Big Picture

Phase Rev is positioned as a **holistic wellness membership** — not a generic fitness app. The site communicates four connected pillars:

1. **Physical Performance** — strength, conditioning, mobility  
2. **Athletic Performance** — sport-specific training and mental edge  
3. **Rev Nutrition** — meal plans, macros, hydration  
4. **Mental Wellness** — meditation, mood, mindfulness  

Every page reinforces that these pillars work **together**, while each pillar also has its own dedicated page for depth.

```
Visitor journey (typical)
─────────────────────────
Homepage → understand brand + all pillars at a glance
    ↓
Ecosystem → see how pillars connect
    ↓
Pillar pages → explore one area in detail
    ↓
Coaches → meet the people behind the programs
    ↓
Pricing → choose a membership tier
    ↓
Login / Dashboard preview → imagine the member experience
```

---

## Site-Wide Elements (On Every Public Page)

These appear on all marketing pages and frame the experience.

### Page preloader

**What it is:** A short branded animation when the site first loads — the Phase Rev wordmark with a progress bar.

**Why it exists:** Sets a premium, cinematic first impression and signals that the site is intentional and polished, not a generic template.

### Navigation bar

**What it is:** A floating glass-style header with the Phase Rev name, tagline (*Holistic wellness & performance*), and links to all main pages.

**Why it exists:** Lets visitors move between pillars, coaches, and pricing without returning to the homepage. Pillar links are grouped so the structure is easy to scan.

**Links included:** Ecosystem, Physical, Athletic, Nutrition, Mental, Coaches, Pricing.

### Footer

**What it is:** Site links organized into Pillars, Explore, and Legal, plus a copyright line and a large decorative **Phase Rev** watermark at the bottom.

**Why it exists:**  
- **Pillars / Explore** — quick access for visitors who scroll to the bottom  
- **Legal** — placeholder links for Privacy, Terms, Contact (to be wired to real pages later)  
- **Watermark** — subtle brand reinforcement; *Rev* uses the site’s green accent color  

### Page transitions & motion

**What it is:** Smooth fade/slide animations as you move between pages, and scroll-reveal animations on sections.

**Why it exists:** Supports the premium wellness brand feel. Motion is restrained and respects users who prefer reduced motion.

### Hero video

**What it is:** A looping background video used on the homepage hero and in media placeholders across pillar pages.

**Why it exists:** Adds life and energy to otherwise static preview content, and gives a consistent visual language before real photography or client footage is added.

---

## Page-by-Page Breakdown

### Homepage — `/`

The main entry point. Its job is to **tell the full Phase Rev story in one scroll** and send people to the right next step.

| Section | What visitors see | Why it was created |
|---------|-------------------|-------------------|
| **Hero** | Headline, subheadline, primary CTA (*Start Assessment*), secondary CTA (*Explore pillars*), key stats (4 pillars, 50+ coaches, etc.), hero video | Immediate clarity on what Phase Rev is and two clear paths: self-discovery or exploration |
| **Pillars preview** | Four cards — Physical, Athletic, Nutrition, Mental — each with tagline and link | Quick scan of the entire offering without leaving the homepage |
| **Ecosystem interactive** | Tabbed/interactive view of how pillars connect; shows programs and features per pillar | Explains the *integrated* membership idea — not four separate products |
| **Assessment preview** | 5-minute assessment concept, sample questions (goals, activity, nutrition) | Introduces the onboarding hook: personalized path across all pillars |
| **Featured coaches** | Grid of highlighted coaches across pillars | Humanizes the brand and builds trust early |
| **Pricing preview** | Three membership tiers (Essential, Performance, Elite) | Surfaces commercial offer before the dedicated pricing page |
| **Community preview** | Member count, groups, events | Signals belonging and ongoing engagement beyond solo training |
| **Testimonials** | Transformation stories from members | Social proof for conversion |
| **Final CTA** | Closing headline with links to memberships and coaches | Last chance to convert before the footer |

---

### Ecosystem — `/ecosystem`

**Page purpose:** Explain **how the four pillars fit together** as one journey — the “membership story” page.

| Section | What visitors see | Why it was created |
|---------|-------------------|-------------------|
| **Hero** | “Four pillars. One complete journey.” with CTAs to explore pillars or view pricing | Frames the page as the connective overview |
| **Ecosystem map** | Visual cards for each pillar with media placeholders, descriptions, and links to pillar pages | Deeper than the homepage preview — full pillar breakdown in one place |
| **Final CTA** | Prompt to begin assessment or view pricing | Drives action after understanding the model |

---

### Physical Performance — `/physical-performance`

**Page purpose:** Sell the **strength & conditioning** side of the membership.

| Section | What visitors see | Why it was created |
|---------|-------------------|-------------------|
| **Hero** | Pillar positioning, training preview media, CTAs to start training or meet coaches | Pillar-specific landing for SEO, ads, and nav |
| **Training programs** | Grid of programs (strength, HIIT, mobility, injury prevention, etc.) | Shows breadth of physical offering |
| **Your coaches** | Coaches filtered to the Physical pillar | Connects programs to real people |
| **Real transformations** | Before/after style journey phases (week-by-week progression) | Proof that structured programs deliver results |
| **Final CTA** | Join now / see all pillars | Conversion back to membership |

---

### Athletic Performance — `/athletic-performance`

**Page purpose:** Speak to **sport-focused athletes** (football, cricket, badminton) and the mental side of competition.

| Section | What visitors see | Why it was created |
|---------|-------------------|-------------------|
| **Hero** | Sport-specific positioning and CTAs | Dedicated entry for athletic audience |
| **Sport-specific programs** | Cards per sport with focus areas | Shows Phase Rev is not generic gym content |
| **Beyond physical training** | Performance psychology, visualization, reaction training | Differentiator — mind + body for athletes |
| **Elite sport coaches** | Athletic pillar coaches | Trust and specialization |
| **Final CTA** | Get started / meet coaches | Conversion |

---

### Rev Nutrition — `/rev-nutrition`

**Page purpose:** Show **nutrition as a tracked, guided experience** — not just meal ideas.

| Section | What visitors see | Why it was created |
|---------|-------------------|-------------------|
| **Hero** | Nutrition pillar intro and CTAs | Pillar landing |
| **Personalized meal plans** | Sample meal plan cards (regional/cuisine-aware copy) | Demonstrates personalization |
| **Nutrition dashboard preview** | Macro breakdown (calories, protein, carbs, fat) and hydration widget | Preview of what members track daily in the app |
| **Final CTA** | View plans / see all pillars | Conversion |

---

### Mental Wellness — `/mental-wellness`

**Page purpose:** Present **mindfulness and emotional wellbeing** as a core pillar, equal to physical training.

| Section | What visitors see | Why it was created |
|---------|-------------------|-------------------|
| **Hero** | Mental wellness positioning | Pillar landing |
| **Sessions & practices** | Meditation, breathing, journaling, CBT-style activities | Shows variety of mental health tools |
| **Mood tracker** | Interactive “how are you today?” mood selection | Preview of daily check-in feature in the member experience |
| **Final CTA** | Start free trial / see all pillars | Conversion |

---

### Coaches — `/coaches`

**Page purpose:** **Discovery and credibility** — who coaches are, what they specialize in, and why members should trust them.

| Section | What visitors see | Why it was created |
|---------|-------------------|-------------------|
| **Hero** | “Train With the Best” positioning | Sets tone for premium coaching |
| **Coach profiles** | Full profiles: photo placeholder, credentials, bio, ratings, session counts | Deep trust-building; supports higher-tier memberships with 1:1 coaching |
| **Final CTA** | Book your coach / view memberships | Links coaching value to paid tiers |

---

### Pricing — `/pricing`

**Page purpose:** **Commercial decision page** — compare tiers and understand what each membership includes.

| Section | What visitors see | Why it was created |
|---------|-------------------|-------------------|
| **Hero** | Membership positioning | Commercial landing |
| **Choose your membership** | Essential ($49), Performance ($99), Elite ($199) with feature lists; Performance highlighted as recommended | Clear tier structure for sales conversations |
| **Feature comparison table** | Side-by-side checklist across tiers | Removes ambiguity for buyers comparing plans |
| **Final CTA** | 7-day trial / talk to a coach | Low-friction trial messaging |

**Membership tiers (V1 copy):**

- **Essential** — All pillar libraries, basic meal planning, meditation library, progress tracking, community  
- **Performance** — Everything in Essential + personalized guidance, advanced macros, monthly coach consultation, sport programs, achievements  
- **Elite** — Everything in Performance + weekly 1:1 sessions, video form analysis, custom meal plans, priority booking  

---

### Login — `/login`

**Page purpose:** **Visual placeholder** for the future sign-in flow.

**Why it exists:** Pricing and trial CTAs need somewhere to lead. The form looks real but does not connect to authentication yet. This is intentional for V1 review.

---

### Member dashboard preview — `/rev/overview`

**Page purpose:** Show **what a logged-in member might see** on day one — not a full app, but a credible overview screen.

Accessible from the footer link **Rev Dashboard**. Uses a separate layout (sidebar + top nav) from the marketing site.

| Section | What members see | Why it was created |
|---------|------------------|-------------------|
| **Overview header** | Dashboard title + streak badge | Daily engagement hook |
| **Progress cards** | Snapshot metrics across pillars (workouts, nutrition, mental, etc.) | At-a-glance wellness status |
| **Workout summary** | Today’s session, calories burned, completion | Core fitness loop preview |
| **Meditation streak** | Consecutive days + weekly goal progress | Mental pillar engagement |
| **Macro visualization** | Calories and macros vs targets | Nutrition tracking preview |
| **Hydration widget** | Water intake vs daily target | Supporting nutrition habit |
| **Achievements** | Unlocked and locked badges | Gamification / motivation |
| **Recent activity** | Timeline of recent actions | Sense of an active, living account |

**Sidebar note:** Workouts, Nutrition, Mental, Progress, and Settings appear in the nav but are **disabled in V1** — they preview the future app structure without building every screen yet.

---

## Reusable Building Blocks (Why They Exist)

These are not pages themselves, but they appear across the site. Understanding them helps explain consistency.

| Component / pattern | Role |
|---------------------|------|
| **Pillar hero** | Shared full-width hero used on every pillar, coaches, pricing, and ecosystem page — same structure, different copy and video label |
| **Final CTA** | Repeated closing section on most pages — consistent conversion block at the bottom |
| **Glass cards** | Frosted card style for coaches, programs, features — premium, modern wellness aesthetic |
| **Cinematic media placeholders** | Video/image areas with looping footage where real assets will go later |
| **Animated section headers** | Eyebrow + title + subtitle pattern for scannable sections |
| **CTA buttons** | Primary (green) and secondary actions — consistent call-to-action styling |

---

## Design & Brand Choices (V1)

| Element | Choice | Reason |
|---------|--------|--------|
| **Color palette** | Dark background, light text, green accent (`#8dff4d`), cyan secondary | Premium, focused, energetic — distinct from light “startup” wellness sites |
| **Typography** | Space Grotesk (headings), Inter (body) | Modern and readable; headings feel editorial |
| **Tone of voice** | Wellness & performance — not “tech platform” or “operating system” | Speaks to members, not investors; holistic rather than SaaS |
| **“Phase Rev” branding** | “Phase” in white, “Rev” in green | Consistent wordmark across navbar, footer watermark, and preloader |
| **Motion** | Scroll reveals, page transitions, interactive ecosystem tabs | Engagement without overwhelming content |

---

## How Content Is Managed in V1

All copy, coach data, pricing, pillar definitions, and dashboard numbers live in **`src/constants/`** files — for example:

- `navigation.ts` — site name, nav links, footer links  
- `hero.ts` — homepage and page hero text  
- `pillars.ts` — four pillars, programs, sports, meals, mental sessions  
- `coaches.ts` — coach profiles and testimonials  
- `pricing.ts` — tiers and comparison table  
- `assessment.ts` — assessment and community preview copy  
- `dashboard.ts` — member dashboard sample data  

**For the client:** Updating V1 copy means editing these files (or, in a future version, a CMS/admin). Pages do not hardcode marketing text — they pull from constants so content stays consistent site-wide.

---

## Suggested Walkthrough for Client Review

When presenting V1 to the client, this order mirrors the intended story:

1. **Homepage** — First impression, full offering, assessment hook  
2. **Ecosystem** — How pillars connect as one membership  
3. **One pillar page** (e.g. Physical) — Depth of a single area  
4. **Coaches** — Human expertise behind the programs  
5. **Pricing** — Commercial model and tier differences  
6. **Login** — Explain it’s UI-only for now  
7. **Rev Dashboard** (`/rev/overview`) — Future member experience preview  
8. **Footer watermark** — Brand detail on scroll to bottom  

---

## What Comes After Version 1

Typical next phases (not built yet):

- Real authentication and member accounts  
- Payment integration (Stripe, etc.)  
- Working assessment with saved results and recommendations  
- Live coach booking and consultations  
- Full member app (workouts, nutrition logging, mental sessions)  
- CMS or admin for coaches, pricing, and content  
- Legal pages (Privacy, Terms, Contact)  
- Real photography, client video, and member testimonials  

---

## Quick Reference — All Routes

| URL | Page |
|-----|------|
| `/` | Homepage |
| `/ecosystem` | Four-pillar ecosystem overview |
| `/physical-performance` | Physical pillar |
| `/athletic-performance` | Athletic pillar |
| `/rev-nutrition` | Nutrition pillar |
| `/mental-wellness` | Mental wellness pillar |
| `/coaches` | Coach discovery |
| `/pricing` | Membership pricing |
| `/login` | Login UI (no backend) |
| `/rev/overview` | Member dashboard preview |

---

*This document describes Phase Rev Website Version 1 as built for client review. For the current build, see [CLIENT_GUIDE_V2.md](./CLIENT_GUIDE_V2.md). Technical docs: [ARCHITECTURE.md](./ARCHITECTURE.md) and [DEVELOPMENT_LOG.md](./DEVELOPMENT_LOG.md).*
