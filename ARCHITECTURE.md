# Phase-Rev — Frontend Architecture

Technical reference for the Phase Rev V2 review build — Next.js 15 App Router, TypeScript, Tailwind v4, Framer Motion.

> **Client-facing overview:** [CLIENT_GUIDE_V2.md](./CLIENT_GUIDE_V2.md)  
> **Member auth & backend integration:** [FRONTEND_BACKEND_INTEGRATION.md](./FRONTEND_BACKEND_INTEGRATION.md)  
> **Iteration history & debugging:** [DEVELOPMENT_LOG.md](./DEVELOPMENT_LOG.md)

**Current state:** Full marketing site + Rev member preview. Content in `src/constants/`. **Frontend-only auth** with demo member, local profile data, and member preview gates. See [FRONTEND_BACKEND_INTEGRATION.md](./FRONTEND_BACKEND_INTEGRATION.md) for backend integration.

---

## 1. Complete Folder Structure

```
PHASE-REV/
├── FRONTEND_BACKEND_INTEGRATION.md  # Frontend ↔ backend integration (canonical)
├── ARCHITECTURE.md
├── CLIENT_GUIDE_V2.md
├── DEVELOPMENT_LOG.md
├── README.md
├── components.json
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
├── public/                      # Static assets (add herophaserev.mp4 here)
└── src/
    ├── app/
    │   ├── layout.tsx
    │   ├── loading.tsx
    │   ├── error.tsx
    │   ├── not-found.tsx
    │   ├── globals.css
    │   ├── (public)/            # Marketing site — PublicShell
    │   │   ├── layout.tsx
    │   │   ├── page.tsx         # /
    │   │   ├── ecosystem/
    │   │   ├── physical-performance/
    │   │   ├── athletic-performance/
    │   │   ├── rev-nutrition/
    │   │   ├── mental-wellness/
    │   │   ├── coaches/
    │   │   └── pricing/
    │   ├── (auth)/
    │   │   ├── layout.tsx       # No navbar/footer
    │   │   └── login/
    │   └── (rev)/               # Member preview — RevShell
    │       ├── layout.tsx
    │       └── rev/
    │           ├── page.tsx     # → /rev/overview
    │           └── overview/
    ├── components/
    │   ├── membership/            # MemberPreviewGate
    │   ├── globe/               # SVG regional meal globe
    │   │   ├── svg-globe.tsx
    │   │   └── meal-recommendation-globe.tsx
    │   ├── motion/              # Reveal, Stagger, PageTransition, etc.
    │   ├── layout/              # Container, Section, SectionHeader
    │   ├── buttons/             # CTAButton
    │   ├── cards/               # GlassCard
    │   ├── navigation/          # Navbar, Footer, PublicShell, RevShell
    │   ├── overlays/            # PagePreloader, CinematicMediaPlaceholder
    │   ├── skeletons/
    │   └── ui/                  # shadcn primitives
    ├── sections/
    │   ├── landing/             # Hero, pillars, assessment, ecosystem, etc.
    │   ├── ecosystem/
    │   ├── nutrition/           # RegionalMeals, MealPlan, MacroViz
    │   ├── physical/ | athletic/ | mental/
    │   ├── coaches/ | pricing/ | login/ | rev/
    │   └── shared/              # PillarHeroSection
    ├── animations/
    │   ├── variants.ts
    │   └── gsap-config.ts
    ├── stores/                  # ui, session, user-data, portal-filter
    ├── hooks/
    │   └── use-member-access.ts # isMember, useUserProfile
    ├── stores/                  # ui, session, portal-filter (scaffold)
    ├── providers/
    ├── constants/               # All marketing + sample data
    │   ├── navigation.ts        # siteMeta, featureFlags, nav
    │   ├── hero.ts | pillars.ts | coaches.ts | pricing.ts
    │   ├── assessment.ts
    │   ├── nutrition-regions.ts
    │   └── nutrition-region-coverage.ts
    ├── services/                # Stubs for future API layer
    ├── types/
    └── lib/
        ├── utils.ts
        ├── auth.ts              # validateMemberCredentials (stub)
        ├── bmi.ts               # BMI calc, categories, gauge %
        ├── world-map.ts         # d3-geo paths + region → country IDs
        └── globe-projection.ts  # GlobeRotation type + projection helpers
```

---

## 2. Routing Tree

```
/                                    → Home (hero → pillars → assessment → ecosystem → …)
/ecosystem                           → Four-pillar ecosystem map
/physical-performance                → Physical pillar
/athletic-performance                → Athletic pillar
/rev-nutrition                       → Nutrition pillar (+ #regional globe)
/mental-wellness                     → Mental pillar
/coaches                             → Coach directory
/pricing                             → Membership tiers
/login                               → Auth UI only (no backend)

/rev                                  → Redirect to /rev/overview
/rev/overview                        → Member dashboard preview

/portal/*                            → 301 → /rev/overview (legacy URLs)
```

**Route groups:** `(public)`, `(auth)`, `(rev)` — no URL segment, distinct layouts.

**Homepage section order** (`(public)/page.tsx`): Hero → Pillars → Assessment → Ecosystem → Coaches → Pricing → Community → Testimonials → Final CTA.

**Assessment:** Homepage section only (`#assessment`); no dedicated `/assessment` route in MVP.

---

## 3. Shared Layouts

### Root Layout (`src/app/layout.tsx`)
- Loads Space Grotesk, Inter, JetBrains Mono via `next/font`
- Wraps entire app in `AppProviders`
- Sets global metadata template

### Public Layout (`src/app/(public)/layout.tsx`)
- Wraps content in `PublicShell`
- Slots: **Navbar** (top) → **main** → **Footer** (bottom)
- Hooks: scroll restoration, route-change cleanup, ⌘K shortcut
- Intended for visitors and unauthenticated exploration

### Rev Layout (`src/app/(rev)/layout.tsx`)
- Wraps content in `RevShell`
- Slots: **RevSidebar** (left) → **RevTopNav** + **main**
- Only Overview is active in MVP; other sidebar items are disabled previews
- Auth guard will be added later at layout or middleware level

### Loading Strategy
| Boundary | File | Scope |
|----------|------|-------|
| Root | `app/loading.tsx` | App-wide fallback |
| Public | `(public)/loading.tsx` | Marketing pages |
| Rev | `(rev)/rev/loading.tsx` | Dashboard preview |

### Error Strategy
- `app/error.tsx` — client error boundary at root
- Per-route `error.tsx` can be added as features grow
- Portal routes should get dedicated error boundaries for data-heavy views

---

## 4. State Management Decisions

| Concern | Tool | Store / Location | Rationale |
|---------|------|------------------|-----------|
| Server data | TanStack Query | `QueryProvider` | Cache, stale-while-revalidate, dedup |
| UI chrome | Zustand | `useUIStore` | Sidebar, mobile nav, search query |
| Session (client) | Zustand + persist | `useSessionStore` | Optimistic auth state until real auth |
| Portal filters | Zustand | `usePortalFilterStore` | Pillar filter, date range — ephemeral |
| Toasts | React Context | `ToastProvider` | Imperative API, low frequency |
| Modals | React Context | `ModalProvider` | Stack-based modal registry |
| Command palette | React Context | `CommandPaletteProvider` | Global ⌘K, item registration |
| Theme | next-themes | `ThemeProvider` | Forced dark — extensible later |
| Form state | React Hook Form | Per-form | Local, uncontrolled, Zod validation |

**Rules:**
- Server Components fetch data; never put fetch results in Zustand
- Zustand for client-only, synchronous UI state
- TanStack Query for anything that will come from an API
- No prop drilling for toasts/modals — use provider hooks

---

## 5. Animation Architecture

### Layer 1 — Framer Motion (UI micro-interactions)
- `LazyMotion` + `domAnimation` via `MotionProvider` (reduces bundle)
- Shared variants in `src/animations/variants.ts`: `fadeIn`, `fadeInUp`, `staggerContainer`, `scaleIn`
- Use on cards, modals, page sections, list items

### Layer 2 — GSAP (cinematic sequences)
- Config in `src/animations/gsap-config.ts`
- Reserved for hero timelines, scroll-linked reveals, complex choreography
- Always gate with `prefersReducedMotion()`

### Layer 3 — Lenis (smooth scroll)
- `SmoothScrollProvider` wraps app when `featureFlags.enableSmoothScroll`
- Native scroll restoration handled separately in `useScrollRestoration`
- GSAP ScrollTrigger should sync with Lenis instance when both are active

### Layer 4 — SVG Globe (nutrition regional meals)
- `components/globe/svg-globe.tsx` — orthographic projection, drag rotation
- `lib/world-map.ts` — Natural Earth country paths via `world-atlas` + `topojson-client`
- `d3-geo` for projection; region highlights via `getCountryIdsForRegion()`
- No WebGL on nutrition page (legacy Three.js deps remain in package.json but unused)

### Layer 4b — Three.js / R3F (optional, not wired in V2)
- Packages present for future hero/3D work; not mounted in current pages

### Layer 5 — Page Transitions
- `components/overlays/PageTransition` — AnimatePresence on route key
- Feature-flagged via `featureFlags.enablePageTransitions`
- Portal routes: prefer subtle crossfade; public routes: allow cinematic

### Motion Primitives
- Add `motion-primitives` components to `components/ui/` as needed
- Treat as styled Framer wrappers, not business components

---

## 6. Reusable Component Inventory

### Key components (`components/`)

| Directory | Key files |
|-----------|-----------|
| **globe** | `svg-globe.tsx`, `meal-recommendation-globe.tsx` |
| **motion** | `Reveal`, `Stagger`, `PageTransition`, `ProgressFill`, `AnimatedSectionHeader` |
| **navigation** | `Navbar`, `Footer`, `PublicShell`, `RevShell`, `RevSidebar`, `RevTopNav` |
| **overlays** | `PagePreloader`, `CinematicMediaPlaceholder`, `AnimatedCounter` |
| **layout** | `Container`, `Section`, `SectionHeader` |
| **cards** | `GlassCard` |
| **buttons** | `CTAButton` |
| **skeletons** | `Skeleton`, `PageSkeleton` |
| **ui** | shadcn — `Button`, `Input`, etc. |

### Key sections (`sections/`)

| Directory | Key sections |
|-----------|--------------|
| **landing** | `HeroSection`, `PillarsPreviewSection`, `AssessmentPreviewSection`, `EcosystemInteractiveSection`, `TestimonialsSection`, `FinalCtaSection` |
| **nutrition** | `RegionalMealsSection`, `MealPlanCardsSection`, `NutritionDashboardSection`, `MacroVizSection` |
| **physical** | `ProgramsGridSection`, `TransformationSection` |
| **athletic** | `SportsCardsSection`, `AthleticFeaturesSection` |
| **mental** | `MeditationCardsSection`, `MoodTrackerSection` |
| **coaches** | `CoachesGridSection`, `CoachProfilesSection` |
| **pricing** | `PricingPreviewSection`, `FeatureComparisonSection` |
| **rev** | `ProgressCardsSection`, `WorkoutSummarySection`, `AchievementsSection`, etc. |
| **shared** | `PillarHeroSection` |

**Composition rule:** Pages import sections. Sections import components. Components import `ui/` primitives.

---

## 7. Global Providers

Provider nesting order (outer → inner):

```
QueryProvider
  └── ThemeProvider
        └── MotionProvider
              └── SmoothScrollProvider
                    └── ToastProvider
                          └── ModalProvider
                                └── CommandPaletteProvider
                                      └── {children}
```

| Provider | Responsibility |
|----------|----------------|
| `QueryProvider` | TanStack Query client, default staleTime 60s |
| `ThemeProvider` | Forced dark theme via next-themes |
| `MotionProvider` | Framer LazyMotion bundle reduction |
| `SmoothScrollProvider` | Lenis smooth scrolling |
| `ToastProvider` | Global toast queue + `useToast()` |
| `ModalProvider` | Modal stack + `useModal()` |
| `CommandPaletteProvider` | ⌘K palette + `useCommandPalette()` |

Exported from `src/providers/index.ts` as `AppProviders`.

---

## 8. Performance Optimization Decisions

| Area | Decision |
|------|----------|
| **RSC-first** | Default to Server Components; `"use client"` only for interactivity |
| **Code splitting** | Globe loads client-side; heavy unused libs (Three, Recharts) not mounted in V2 |
| **Package imports** | `optimizePackageImports` for lucide, framer-motion, recharts |
| **Images** | `next/image` with AVIF/WebP; sizes defined in `lib/image.ts` |
| **Fonts** | `next/font` with `display: swap` — no layout shift |
| **Motion bundle** | `LazyMotion` + `domAnimation` instead of full framer-motion |
| **Query caching** | 60s staleTime, no refetch on window focus |
| **Route loading** | Segment-level `loading.tsx` + skeleton components |
| **Scroll** | Lenis feature-flagged; disabled path = native scroll |
| **Globe** | SVG + d3-geo; country TopoJSON loaded once; `data-lenis-prevent` on scrollable meal panel |
| **3D** | Three.js not used in V2 pages; remove deps when cleaning unused packages |

---

## 9. Suggested npm Dependencies

Already declared in `package.json`:

**Core:** `next`, `react`, `react-dom`, `typescript`

**Styling:** `tailwindcss`, `@tailwindcss/postcss`, `clsx`, `tailwind-merge`, `class-variance-authority`

**UI:** `@radix-ui/*` (via shadcn), `lucide-react`, `next-themes`

**Animation:** `framer-motion`, `gsap`, `lenis`

**Globe / geo:** `d3-geo`, `topojson-client`, `world-atlas`

**Optional / scaffold (in package.json, not all used):** `three`, `@react-three/fiber`, `@react-three/drei`, `recharts`, `embla-carousel-react`

**Data & Forms:** `@tanstack/react-query`, `react-hook-form`, `@hookform/resolvers`, `zod`

**State:** `zustand`

**Media:** `embla-carousel-react`

**Charts:** `recharts`

**Optional (add when needed):**
- `motion-primitives` — animated UI primitives
- `@tanstack/react-query-devtools` — dev only
- `cmdk` — command palette UI (pairs with CommandPaletteProvider)

**Install:**
```bash
npm install
npx shadcn@latest init   # already configured via components.json
npx shadcn@latest add button dialog toast dropdown-menu
```

---

## 10. Suggested Coding Conventions

1. **One component per file** — co-locate types if component-specific
2. **Server by default** — add `"use client"` only when using hooks, events, or browser APIs
3. **No business logic in components** — delegate to `services/` when APIs exist
4. **Constants over magic strings** — use `constants/routes.ts`, `constants/pillars.ts`
5. **Barrel exports sparingly** — `index.ts` at folder level for public API only
6. **Colocate tests** — `ComponentName.test.tsx` next to component (when added)
7. **Feature flags** — `config/site.ts` for toggling scroll, transitions, palette
8. **Accessibility** — respect `prefers-reduced-motion`; semantic HTML in sections
9. **No default exports in lib/utils** — except Next.js pages and layouts
10. **Import order:** React → Next → third-party → `@/` absolute → relative

---

## 11. Naming Conventions

| Entity | Convention | Example |
|--------|------------|---------|
| Files | kebab-case | `portal-sidebar.tsx` |
| Components | PascalCase | `PortalSidebar` |
| Hooks | camelCase, `use` prefix | `useScrollRestoration` |
| Stores | camelCase, `use` prefix | `useUIStore` |
| Constants | SCREAMING_SNAKE or objects | `publicRoutes`, `colors` |
| Types/Interfaces | PascalCase | `NavItem`, `ToastConfig` |
| Route segments | kebab-case | `/physical-performance` |
| CSS variables | kebab-case | `--color-accent-green` |
| Provider files | kebab-case + `-provider` | `toast-provider.tsx` |
| Section files | kebab-case + `-section` | `hero-section.tsx` |

---

## 12. Component Communication Strategy

```
┌─────────────────────────────────────────────────────────┐
│  Page (Server Component)                                │
│  - fetch data, pass as props to sections                │
└────────────────────┬────────────────────────────────────┘
                     │ props
┌────────────────────▼────────────────────────────────────┐
│  Section (Server or Client)                             │
│  - composes multiple components                         │
│  - owns section-level animation orchestration           │
└────────────────────┬────────────────────────────────────┘
                     │ props + callbacks
┌────────────────────▼────────────────────────────────────┐
│  Component (mostly Client for interactivity)            │
│  - presentational, minimal local state                  │
└─────────────────────────────────────────────────────────┘
```

**Patterns:**

| Need | Pattern |
|------|---------|
| Parent → child data | Props (prefer serializable for RSC) |
| Child → parent event | Callback props (`onSelect`, `onSubmit`) |
| Cross-tree UI (toast, modal) | Provider hooks (`useToast`, `useModal`) |
| Global UI chrome | Zustand (`useUIStore`) |
| Server data | TanStack Query hooks in client sections |
| Sibling coordination | Lift state to section or use Zustand slice |
| URL state | `searchParams` / `useSearchParams` for filters |
| Command palette items | `registerItems()` on mount via `useEffect` |

**Anti-patterns to avoid:**
- Prop drilling more than two levels — use context or Zustand
- Fetching in Zustand — use TanStack Query
- Global event emitters — use provider pattern
- Importing sections from components — direction is always up

---

## Team Workstream Split (Suggested)

| Developer | Ownership |
|-----------|-----------|
| Dev 1 | Public layout, navbar, footer, landing sections |
| Dev 2 | Pillar pages (physical, athletic, nutrition, mental) |
| Dev 3 | Portal shell, sidebar, dashboard, progress |
| Dev 4 | Assessment, coaches, pricing, shared cards/buttons |
| Dev 5 | Animation layer, 3D overlays, charts, performance |

---

## Regional Meals Globe (implementation notes)

```
nutrition-regions.ts + nutrition-region-coverage.ts
        ↓
RegionalMealsSection (region state, chevron nav)
        ↓
MealRecommendationGlobe → SvgGlobe
        ↓
world-map.ts (country paths, highlight IDs per region)
```

- **14 regions** with lat/lng clusters for auto-rotation focus
- **Styling:** ocean `#14181c`, land `#3d4650`, highlight `rgba(68,110,230,0.42)`
- **Interaction:** pointer drag rotates globe; region switch updates highlights + meal list

## Assessment Wizard (implementation notes)

```
constants/assessment.ts (goals, activity, copy)
        ↓
AssessmentPreviewSection (4-step client state)
        ↓
lib/bmi.ts (BMI, category, gauge percent)
```

Steps: body metrics → target & goal → activity → results with recommended pillar path. **Members:** results saved to local profile store. **Visitors:** results blurred with sign-in CTA. See [FRONTEND_BACKEND_INTEGRATION.md](./FRONTEND_BACKEND_INTEGRATION.md).

## Member auth & user data (implementation notes)

```
constants/test-auth.ts + lib/auth.ts
        ↓
login-section → session-store (localStorage)
        ↓
ensureProfile → user-data-store (localStorage, per userId)
        ↓
useMemberAccess / useUserProfile hooks
        ↓
MemberPreviewGate (public pages) | RevAuthGuard (/rev/*)
```

**Full integration guide:** [FRONTEND_BACKEND_INTEGRATION.md](./FRONTEND_BACKEND_INTEGRATION.md)

## Next Steps (post-V2)

1. Connect auth + profile API (see FRONTEND_BACKEND_INTEGRATION.md checklist)
2. Add `public/herophaserev.mp4` or update hero video path
3. Remove unused deps (Three.js stack, etc.) after audit
4. CMS or admin for constants migration
5. Stripe / membership billing

---

*Last updated: July 2026*
