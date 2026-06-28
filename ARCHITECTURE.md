# Phase-Rev — Frontend Architecture

Staff-level foundation document for a team of five frontend developers.
Scaffold only — no UI, pages, business logic, auth, or backend.

> **Debugging & iteration history:** see [DEVELOPMENT_LOG.md](./DEVELOPMENT_LOG.md) for what was built, why, known issues, and a step-by-step debugging playbook.

---

## 1. Complete Folder Structure

```
PHASE-REV/
├── .env.example
├── .gitignore
├── ARCHITECTURE.md
├── components.json              # shadcn/ui config
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
├── public/
│   ├── fonts/
│   └── images/
└── src/
    ├── app/
    │   ├── layout.tsx           # Root layout — fonts, providers
    │   ├── loading.tsx          # Global loading boundary
    │   ├── error.tsx            # Global error boundary
    │   ├── not-found.tsx
    │   ├── globals.css          # Tailwind v4 + design tokens
    │   ├── (public)/            # Route group — no URL segment
    │   │   ├── layout.tsx       # PublicShell wrapper
    │   │   ├── loading.tsx
    │   │   ├── page.tsx         # /
    │   │   ├── about/
    │   │   ├── ecosystem/
    │   │   ├── physical-performance/
    │   │   ├── athletic-performance/
    │   │   ├── rev-nutrition/
    │   │   ├── mental-wellness/
    │   │   ├── coaches/
    │   │   ├── assessment/
    │   │   ├── pricing/
    │   │   ├── login/
    │   │   └── signup/
    │   └── (portal)/            # Route group — no URL segment
    │       ├── layout.tsx       # PortalShell wrapper
    │       └── portal/
    │           ├── loading.tsx
    │           ├── page.tsx     # /portal
    │           ├── overview/
    │           ├── workouts/
    │           ├── combat/
    │           ├── athletics/
    │           ├── nutrition/
    │           ├── journal/
    │           ├── meditation/
    │           ├── progress/
    │           ├── consultations/
    │           ├── community/
    │           └── settings/
    ├── components/
    │   ├── inventory.ts         # Component manifest
    │   ├── ui/                  # shadcn primitives
    │   ├── cards/
    │   ├── buttons/
    │   ├── inputs/
    │   ├── charts/
    │   ├── modals/
    │   ├── navigation/          # Shells, navbar, sidebar
    │   ├── overlays/
    │   ├── loaders/
    │   └── skeletons/
    ├── sections/
    │   ├── inventory.ts         # Section manifest
    │   ├── landing/
    │   ├── physical/
    │   ├── athletic/
    │   ├── nutrition/
    │   ├── mental/
    │   ├── assessment/
    │   ├── coaches/
    │   ├── pricing/
    │   └── portal/
    ├── animations/
    │   ├── index.ts
    │   ├── variants.ts          # Framer Motion presets
    │   └── gsap-config.ts       # GSAP defaults + a11y
    ├── hooks/
    │   ├── index.ts
    │   ├── use-scroll-restoration.ts
    │   ├── use-keyboard-shortcuts.ts
    │   ├── use-media-query.ts
    │   └── use-route-change-cleanup.ts
    ├── stores/
    │   ├── index.ts
    │   ├── ui-store.ts
    │   ├── session-store.ts
    │   └── portal-filter-store.ts
    ├── providers/
    │   ├── index.ts             # AppProviders composition
    │   ├── query-provider.tsx
    │   ├── theme-provider.tsx
    │   ├── motion-provider.tsx
    │   ├── smooth-scroll-provider.tsx
    │   ├── toast-provider.tsx
    │   ├── modal-provider.tsx
    │   └── command-palette-provider.tsx
    ├── constants/
    │   ├── routes.ts
    │   ├── navigation.ts
    │   ├── pillars.ts
    │   └── theme.ts
    ├── services/
    │   └── index.ts             # Data layer stubs
    ├── types/
    │   ├── index.ts
    │   ├── navigation.ts
    │   └── user.ts
    ├── lib/
    │   ├── utils.ts             # cn()
    │   ├── image.ts             # next/image config
    │   └── dynamic.ts           # dynamic import registry
    └── config/
        └── site.ts
```

---

## 2. Routing Tree

```
/                                    → (public) Home
/about                               → About
/ecosystem                           → Ecosystem overview
/physical-performance                → Pillar 01
/athletic-performance                → Pillar 02
/rev-nutrition                       → Pillar 03
/mental-wellness                     → Pillar 04
/coaches                             → Coach directory
/assessment                          → Public assessment flow
/pricing                             → Membership tiers
/login                               → Auth shell (no impl)
/signup                              → Auth shell (no impl)

/portal                              → Portal index (redirect target)
/portal/overview                     → Member dashboard
/portal/workouts                     → Physical training
/portal/combat                       → Combat / martial arts
/portal/athletics                    → Sport-specific training
/portal/nutrition                    → Meal & macro tracking
/portal/journal                      → AI journaling
/portal/meditation                   → Meditation library
/portal/progress                     → Cross-pillar analytics
/portal/consultations                → Booking & sessions
/portal/community                    → Community hub
/portal/settings                     → Account preferences
```

**Route groups:** `(public)` and `(portal)` share no URL prefix but apply distinct layouts.
**No blogs, SEO pages, or CMS routes.**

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

### Portal Layout (`src/app/(portal)/layout.tsx`)
- Wraps content in `PortalShell`
- Slots: **PortalSidebar** (left) → **PortalTopNav** + **main**
- Same global hooks as public shell
- Sidebar collapse state lives in `useUIStore`
- Auth guard will be added later at layout or middleware level

### Loading Strategy
| Boundary | File | Scope |
|----------|------|-------|
| Root | `app/loading.tsx` | App-wide fallback |
| Public | `(public)/loading.tsx` | Marketing pages |
| Portal | `portal/loading.tsx` | Authenticated views |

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

### Layer 4 — Three.js / R3F (immersive backgrounds)
- Dynamic import only (`src/lib/dynamic.ts`) — `ssr: false`
- Lives in `components/overlays/`
- Mount on hero / ecosystem pages only; dispose on unmount

### Layer 5 — Page Transitions
- `components/overlays/PageTransition` — AnimatePresence on route key
- Feature-flagged via `featureFlags.enablePageTransitions`
- Portal routes: prefer subtle crossfade; public routes: allow cinematic

### Motion Primitives
- Add `motion-primitives` components to `components/ui/` as needed
- Treat as styled Framer wrappers, not business components

---

## 6. Reusable Component Inventory

### Atomic (`components/`)

| Directory | Components |
|-----------|------------|
| **cards** | MealCard, MeditationCard, ProgramCard, ExerciseCard, CoachCard, MembershipCard, QuestionCard, ResultCard |
| **buttons** | CTAButton, IconButton, GhostButton, PillarButton |
| **inputs** | SearchInput, MacroInput, MoodSelector, DateRangePicker |
| **charts** | MacroCircle, ProgressRing, HydrationWidget, TrendChart |
| **modals** | BookingModal, AssessmentModal, ConfirmModal |
| **navigation** | Navbar, Footer, PortalSidebar, PortalTopNav, Breadcrumbs, MobileNav, CommandPalette |
| **overlays** | PageTransition, HeroParticles, ThreeScene, VideoOverlay |
| **loaders** | PageLoader, SectionLoader, InlineSpinner |
| **skeletons** | CardSkeleton, ChartSkeleton, ListSkeleton, DashboardSkeleton |
| **ui** | shadcn primitives (Button, Dialog, Toast, etc.) |

### Composed (`sections/`)

| Directory | Sections |
|-----------|----------|
| **landing** | HeroSection, HeroBackground, HeroTitle, HeroCTA, HeroParticles, PillarGridSection |
| **physical** | WorkoutSection, ProgramCard, ExerciseCard, ProgressRing |
| **athletic** | SportSelector, SkillDrillSection, CoachVideo |
| **nutrition** | NutritionSection, MealCard, MacroCircle, HydrationWidget |
| **mental** | MentalWellnessSection, MeditationCard, JournalPreview, MoodTracker |
| **assessment** | AssessmentSection, AssessmentProgress, QuestionCard, ResultCard |
| **coaches** | CoachSection, CoachCard, CoachStats |
| **pricing** | PricingSection, MembershipCard, FeatureComparison, CTAButtons |
| **portal** | PortalDashboard, QuickActions, RecentActivity, PillarSummary |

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
| **Code splitting** | Heavy libs (Three, GSAP timelines, Recharts) via `next/dynamic` + `ssr: false` |
| **Package imports** | `optimizePackageImports` for lucide, framer-motion, recharts |
| **Images** | `next/image` with AVIF/WebP; sizes defined in `lib/image.ts` |
| **Fonts** | `next/font` with `display: swap` — no layout shift |
| **Motion bundle** | `LazyMotion` + `domAnimation` instead of full framer-motion |
| **Query caching** | 60s staleTime, no refetch on window focus |
| **Route loading** | Segment-level `loading.tsx` + skeleton components |
| **Scroll** | Lenis feature-flagged; disabled path = native scroll |
| **3D** | Mount Three scenes only on pages that need them; strict cleanup |

---

## 9. Suggested npm Dependencies

Already declared in `package.json`:

**Core:** `next`, `react`, `react-dom`, `typescript`

**Styling:** `tailwindcss`, `@tailwindcss/postcss`, `clsx`, `tailwind-merge`, `class-variance-authority`

**UI:** `@radix-ui/*` (via shadcn), `lucide-react`, `next-themes`

**Animation:** `framer-motion`, `gsap`, `lenis`, `three`, `@react-three/fiber`, `@react-three/drei`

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

## Next Steps

1. `npm install`
2. `npx shadcn@latest add` core primitives
3. Implement `Navbar`, `Footer`, `PortalSidebar` in navigation/
4. Build first section: `HeroSection` in `sections/landing/`
5. Wire auth middleware when backend is ready
