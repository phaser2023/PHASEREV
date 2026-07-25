# Phase-Rev — Development Log

Chronological record of every scaffold iteration: what was built, why, what broke, and how to debug.

**Related docs:**
- [`ARCHITECTURE.md`](./ARCHITECTURE.md) — system design (layouts, state, animation, conventions)
- [`README.md`](./README.md) — quick start

---

## Table of Contents

1. [Session Overview](#1-session-overview)
2. [Iteration Timeline](#2-iteration-timeline)
3. [File-by-File Reference](#3-file-by-file-reference)
4. [Decisions & Rationale](#4-decisions--rationale)
5. [Issues Encountered & Fixes](#5-issues-encountered--fixes)
6. [Debugging Playbook](#6-debugging-playbook)
7. [Intentional Gaps](#7-intentional-gaps)
8. [Verification Checklist](#8-verification-checklist)
9. [Future Iteration Template](#9-future-iteration-template)

---

## 1. Session Overview

| Field | Value |
|-------|-------|
| **Prompt** | PROMPT #1 — Frontend Foundation, IA & Codebase Design |
| **Scope** | Scaffold only — no UI, pages content, business logic, auth, API, or database |
| **Starting state** | Empty directory (`PHASE-REV/`) |
| **Ending state** | 27 routes, full folder tree, providers/stores/hooks, build passing |
| **Stack** | Next.js 15, TypeScript, Tailwind v4, shadcn-ready, Framer, GSAP, Lenis, Three/R3F |

### What was explicitly NOT built (by design)

- Landing page UI, section components, card components
- Supabase, API routes, database schemas
- Authentication implementation
- shadcn component installs (only `components.json` config)
- Admin routes

---

## 2. Iteration Timeline

### Iteration 1 — Project bootstrap & config

**Goal:** Establish a compilable Next.js 15 foundation.

**Files created:**

| File | Purpose |
|------|---------|
| `package.json` | Scripts + full dependency manifest |
| `tsconfig.json` | Strict TS, `@/*` path alias → `./src/*` |
| `next.config.ts` | Image formats, `optimizePackageImports` |
| `postcss.config.mjs` | Tailwind v4 via `@tailwindcss/postcss` |
| `components.json` | shadcn/ui config (new-york, RSC, CSS variables) |
| `.gitignore` | Standard Next.js ignores |
| `.env.example` | `NEXT_PUBLIC_APP_URL` placeholder |

**Why these choices:**

- **Tailwind v4** — specified in prompt; uses `@import "tailwindcss"` + `@theme inline` (no `tailwind.config.js`)
- **`@/*` alias** — single import root; avoids deep relative paths across a large tree
- **`optimizePackageImports`** — tree-shakes lucide, framer-motion, recharts at build time
- **Turbopack dev** — `--turbopack` flag for faster local iteration

---

### Iteration 2 — Design tokens & constants

**Goal:** Centralize colors, typography, routes, and navigation so no magic strings appear in components later.

**Files created:**

| File | Purpose |
|------|---------|
| `src/app/globals.css` | Tailwind v4 theme tokens matching prompt color system |
| `src/constants/theme.ts` | JS-accessible color/typography/animation constants |
| `src/constants/routes.ts` | Typed route map (`publicRoutes`, `portalRoutes`) |
| `src/constants/pillars.ts` | Four pillar definitions + services/features |
| `src/constants/navigation.ts` | Nav item arrays for public + portal |
| `src/config/site.ts` | App name, description, feature flags |

**Why:**

- **Dual token locations (CSS + TS)** — CSS vars for styling, TS constants for charts/canvas/JS animations
- **Feature flags in `site.ts`** — toggle Lenis, command palette, page transitions without code deletion
- **`as const` on route objects** — enables union types like `PublicRoute` for type-safe links

**Color mapping (prompt → implementation):**

| Token | Value | CSS variable |
|-------|-------|--------------|
| Primary BG | `#050505` | `--color-bg-primary` |
| Secondary BG | `#0D0D0D` | `--color-bg-secondary` |
| Card BG | `rgba(255,255,255,0.04)` | `--color-bg-card` |
| Border | `rgba(255,255,255,0.08)` | `--color-border` |
| Accent Green | `#8DFF4D` | `--color-accent-green` |
| Accent Cyan | `#00E5FF` | `--color-accent-cyan` |
| Text Primary | `#F6F6F6` | `--color-text-primary` |
| Text Secondary | `#9CA3AF` | `--color-text-secondary` |

**Typography (prompt → `next/font`):**

| Role | Font | CSS variable |
|------|------|--------------|
| Headings | Space Grotesk | `--font-space-grotesk` |
| Body | Inter | `--font-inter` |
| Numeric | JetBrains Mono | `--font-jetbrains-mono` |

---

### Iteration 3 — Types, lib utilities & services stub

**Goal:** Shared contracts before any UI work.

**Files created:**

| File | Purpose |
|------|---------|
| `src/types/index.ts` | `User`, `NavItem`, `ToastConfig`, `ModalConfig`, etc. |
| `src/types/navigation.ts` | Re-exports navigation types |
| `src/types/user.ts` | Re-exports user types |
| `src/lib/utils.ts` | `cn()` — clsx + tailwind-merge (shadcn standard) |
| `src/lib/image.ts` | `next/image` sizes/quality presets |
| `src/lib/dynamic.ts` | Registry for `next/dynamic` heavy imports |
| `src/services/index.ts` | Empty service layer stub with comment |

**Why:**

- Types defined upfront so providers/stores compile with correct shapes
- `services/` is a deliberate seam — when backend arrives, API calls go here, not in components
- `dynamic.ts` documents where Three.js/Recharts must be lazy-loaded

---

### Iteration 4 — Global providers

**Goal:** Compose all cross-cutting client context in one place.

**Files created:**

| File | Client? | Responsibility |
|------|---------|----------------|
| `query-provider.tsx` | Yes | TanStack Query — 60s staleTime, no refetch on focus |
| `theme-provider.tsx` | Yes | next-themes, **forced dark** (`forcedTheme="dark"`) |
| `motion-provider.tsx` | Yes | Framer `LazyMotion` + `domAnimation` (smaller bundle) |
| `smooth-scroll-provider.tsx` | Yes | Lenis wrapper, gated by `featureFlags.enableSmoothScroll` |
| `toast-provider.tsx` | Yes | Toast queue + `useToast()` hook |
| `modal-provider.tsx` | Yes | Modal stack + `useModal()` hook |
| `command-palette-provider.tsx` | Yes | ⌘K state + `registerItems()` API |
| `index.tsx` | Yes | `AppProviders` composition root |

**Provider nesting order (outer → inner) and why:**

```
QueryProvider          ← data layer, no DOM dependency
  ThemeProvider        ← class on <html>, must wrap themed children
    MotionProvider     ← Framer context
      SmoothScrollProvider ← Lenis wraps scrollable DOM
        ToastProvider  ← portals/overlays inside scroll context
          ModalProvider
            CommandPaletteProvider
```

**Why forced dark theme:** Prompt specifies premium dark-only aesthetic. `enableSystem={false}` prevents OS light mode override. Can be relaxed later by removing `forcedTheme`.

---

### Iteration 5 — Zustand stores

**Goal:** Client-only UI state separate from server data.

**Files created:**

| File | State | Persisted? |
|------|-------|------------|
| `ui-store.ts` | sidebar collapsed, mobile nav, search query | No |
| `session-store.ts` | user object, `isAuthenticated` | Yes (localStorage) |
| `portal-filter-store.ts` | active pillar filter, date range | No |
| `index.ts` | Barrel re-exports | — |

**Why three stores instead of one:**

- **UI store** — ephemeral chrome state, resets naturally
- **Session store** — survives refresh (optimistic until real auth)
- **Portal filters** — scoped to dashboard views, shouldn't pollute global UI

**Why NOT Zustand for toasts/modals:** Low-frequency imperative APIs are better as React Context with explicit hooks.

**Initial mistake (fixed in same iteration):** All three stores were in one `stores/index.ts` file. Split into separate files to avoid circular imports and match one-store-per-file convention.

---

### Iteration 6 — Hooks

**Goal:** Cross-layout behaviors extracted from shell components.

| Hook | File | Trigger | Effect |
|------|------|---------|--------|
| `useScrollRestoration` | `use-scroll-restoration.ts` | `pathname` change | `window.scrollTo(0, 0)` |
| `useRouteChangeCleanup` | `use-route-change-cleanup.ts` | `pathname` change | Closes mobile nav, clears search |
| `useKeyboardShortcuts` | `use-keyboard-shortcuts.ts` | `⌘K` / `Ctrl+K` | Toggles command palette |
| `useMediaQuery` | `use-media-query.ts` | resize | Breakpoint booleans |
| `useIsMobile/Tablet/Desktop` | same file | — | Convenience wrappers |

**Why scroll restoration is manual:** Lenis intercepts native scroll. `scroll-behavior: auto` in CSS avoids fighting Lenis. When Lenis is disabled via feature flag, this hook still works.

**Used in:** `PublicShell` and `PortalShell` (both client components).

---

### Iteration 7 — Animation layer

**Files created:**

| File | Contents |
|------|----------|
| `animations/variants.ts` | Framer presets: `fadeIn`, `fadeInUp`, `staggerContainer`, `scaleIn` |
| `animations/gsap-config.ts` | GSAP defaults + `prefersReducedMotion()` helper |
| `animations/index.ts` | Barrel export |

**Why two animation libraries:** Framer for component-level UI motion; GSAP for cinematic scroll-linked sequences (hero, ecosystem). Separation prevents GSAP from bloating every component bundle.

---

### Iteration 8 — App Router & layouts

**Goal:** Wire all 27 routes with correct layout nesting.

**Route groups used:**

| Group | Folder | URL impact | Layout |
|-------|--------|------------|--------|
| `(public)` | `src/app/(public)/` | None — parentheses are invisible | `PublicShell` |
| `(portal)` | `src/app/(portal)/` | None | `PortalShell` |

**Why route groups:** Same app, two completely different chrome (marketing vs dashboard) without `/public/` or `/app/` URL prefixes.

**Layout chain for `/portal/workouts`:**

```
app/layout.tsx (root — fonts, AppProviders)
  └── (portal)/layout.tsx
        └── PortalShell
              └── portal/workouts/page.tsx
```

**Layout chain for `/`:**

```
app/layout.tsx
  └── (public)/layout.tsx
        └── PublicShell
              └── page.tsx
```

**Shell files (structural only, no UI yet):**

| File | `data-layout` attr | Slots (comments mark future components) |
|------|-------------------|----------------------------------------|
| `public-shell.tsx` | `public` | Navbar → main → Footer |
| `portal-shell.tsx` | `portal` | Sidebar → TopNav → main |

**Loading boundaries:**

| File | Scope |
|------|-------|
| `app/loading.tsx` | Global fallback |
| `(public)/loading.tsx` | Marketing routes |
| `portal/loading.tsx` | Authenticated routes |

**Error boundary:** `app/error.tsx` — minimal client component with reset button.

---

### Iteration 9 — Route page shells

**Goal:** Register all routes so `next build` produces a complete route map. Pages return `null` — no UI.

**24 route pages created** (plus 3 loading/error/not-found).

**Naming convention for default exports:**

| Route | Component name |
|-------|----------------|
| `/` | `HomePage` |
| `/about` | `AboutPage` |
| `/portal/overview` | `PortalOverviewPage` |
| … | `Portal{Segment}Page` for portal children |

**Why `return null`:** Prompt forbade generating page UI. Routes exist for build verification and team parallelization.

---

### Iteration 10 — Component & section directory placeholders

**Goal:** Reserve folder structure for team workstreams.

**Created:** `.gitkeep` in every empty component/section subdirectory + `inventory.ts` manifests.

| Manifest | Path | Purpose |
|----------|------|---------|
| Component inventory | `src/components/inventory.ts` | Planned atomic components |
| Section inventory | `src/sections/inventory.ts` | Planned composed sections |

**Why manifests as TS objects:** Type-checked, grep-able, importable in docs tooling. Not runtime code yet.

---

### Iteration 11 — Documentation

| File | Purpose |
|------|---------|
| `ARCHITECTURE.md` | All 12 deliverables from prompt #1 |
| `README.md` | Pointer to architecture doc |

---

### Iteration 12 — Dependency install & build verification

**Commands run:**

```bash
npm install    # 478 packages
npm run typecheck
npm run build  # 27 static routes, ✓ compiled
```

**Resolved versions (notable):**

| Package | Resolved |
|---------|----------|
| next | 15.5.19 |
| react | 19.1.x |

---

## 3. File-by-File Reference

Quick lookup: *"What is this file and when do I touch it?"*

### Root config

| File | Touch when… |
|------|-------------|
| `next.config.ts` | Adding image domains, redirects, headers |
| `package.json` | Adding dependencies |
| `components.json` | Changing shadcn style/aliases |
| `postcss.config.mjs` | Tailwind plugin changes |
| `.env.example` | New `NEXT_PUBLIC_*` vars |

### `src/app/`

| File | Touch when… |
|------|-------------|
| `layout.tsx` | Global fonts, metadata, provider wiring |
| `globals.css` | Design token changes |
| `(public)/layout.tsx` | Public chrome changes |
| `(portal)/layout.tsx` | Portal chrome changes |
| `(public)/*/page.tsx` | Implementing marketing pages |
| `(portal)/portal/*/page.tsx` | Implementing dashboard pages |

### `src/providers/`

| File | Touch when… |
|------|-------------|
| `index.tsx` | Adding/removing global providers |
| `*-provider.tsx` | Changing provider behavior |
| **Must be `.tsx`** if containing JSX | See [Issue #1](#issue-1--provider-index-was-ts-instead-of-tsx) |

### `src/stores/`

| File | Touch when… |
|------|-------------|
| `ui-store.ts` | Sidebar, mobile nav, search state |
| `session-store.ts` | Client auth state (until real auth) |
| `portal-filter-store.ts` | Dashboard filters |

### `src/constants/`

| File | Touch when… |
|------|-------------|
| `routes.ts` | New routes — **update here first** |
| `navigation.ts` | Nav items / sidebar links |
| `pillars.ts` | Pillar content metadata |
| `theme.ts` | Animation timing, JS color refs |

### `src/config/site.ts`

Feature flags:

```ts
enableCommandPalette: true
enablePageTransitions: true
enableSmoothScroll: true
```

Set any to `false` to disable without removing code.

---

## 4. Decisions & Rationale

### Why `(public)` and `(portal)` route groups?

Route groups don't affect URLs. Without them, you'd need either:
- Duplicate layout logic in every page, or
- A single layout with pathname conditionals (fragile, hard to test)

### Why are pages empty (`return null`)?

Prompt #1 scope was architecture only. Empty pages:
- Prove routing compiles
- Let 5 devs claim routes without merge conflicts
- Keep first paint blank until sections are composed in

### Why is auth not enforced on `/portal/*`?

Auth was explicitly out of scope. `session-store` holds optimistic client state for when auth lands. Middleware will be added in a future iteration.

### Why Lenis behind a feature flag?

Lenis can conflict with:
- Native scroll restoration
- GSAP ScrollTrigger
- Modal focus traps

Disabling via `featureFlags.enableSmoothScroll = false` is the fastest debug step for scroll issues.

### Why `scroll-behavior: auto` in CSS?

With `smooth` + Lenis, double-smoothing causes jank. Lenis owns smoothness when enabled.

### Why separate `components/` vs `sections/`?

| Layer | Responsibility | Example |
|-------|----------------|---------|
| `components/` | Atomic, reusable, domain-agnostic | `MealCard`, `CTAButton` |
| `sections/` | Page-level composition + section animation | `HeroSection`, `PricingSection` |

Pages import sections. Sections import components. Never the reverse.

### Why `devtools` on Zustand stores?

Enables Redux DevTools inspection during development. Name labels: `ui-store`, `session-store`, `portal-filter-store`.

---

## 5. Issues Encountered & Fixes

### Issue #1 — Provider index was `.ts` instead of `.tsx`

| | |
|---|---|
| **Symptom** | `tsc` error: `TS1161: Unterminated regular expression literal` on `providers/index.ts` lines 24–30 |
| **Cause** | File contained JSX (`<QueryProvider>`) but extension was `.ts`. TypeScript parsed `<` as regex start. |
| **Fix** | Renamed to `providers/index.tsx` |
| **Prevention** | Any file with JSX must use `.tsx`. `AppProviders` import from `@/providers` resolves to `index.tsx` automatically. |

### Issue #2 — Broken page component names from shell script

| | |
|---|---|
| **Symptom** | Pages exported `UoverviewPage`, `UmentalUwellnessPage`, etc. |
| **Cause** | Bash `sed` capitalization in zsh produced malformed names. Script was interrupted. |
| **Fix** | Manually rewrote all 23 affected `page.tsx` files with correct PascalCase names |
| **Prevention** | Use explicit names in a script (Python/node) or write files directly. Don't rely on sed for PascalCase. |

### Issue #3 — Circular store imports (caught early)

| | |
|---|---|
| **Symptom** | Initial design had `ui-store.ts` re-exporting from `index.ts` which imported from `ui-store.ts` |
| **Fix** | One store per file; `index.ts` only re-exports |
| **Prevention** | Stores never import from their own barrel |

### Issue #4 — npm engine warning (non-blocking)

| | |
|---|---|
| **Symptom** | `EBADENGINE` for `eslint-visitor-keys` on Node v23.11.0 |
| **Impact** | Warning only — install and build succeeded |
| **Action** | None required. Use Node 22 LTS in CI if warnings matter. |

### Issue #5 — Recharts deprecation notice (non-blocking)

| | |
|---|---|
| **Symptom** | npm warns recharts 2.x branch inactive |
| **Impact** | Works for scaffold. Migrate to v3 when implementing charts. |
| **Action** | Track in future chart iteration |

---

## 6. Debugging Playbook

### Blank white page on every route

**Expected right now.** All `page.tsx` files return `null` by design.

**To verify routing works:**
```bash
npm run build
# Should list all 27 routes as ○ (Static)
```

**To verify layout shells mount:** Temporarily add to any page:
```tsx
export default function HomePage() {
  return <p data-testid="home">route works</p>;
}
```

---

### TypeScript errors after adding a provider

1. Check file extension — JSX requires `.tsx`
2. Check `"use client"` directive if using hooks/browser APIs
3. Run `npm run typecheck` for full errors (faster than build)

---

### `useToast` / `useModal` / `useCommandPalette` throws

```
Error: useToast must be used within ToastProvider
```

**Cause:** Component rendered outside `AppProviders` tree.

**Check chain:**
```
app/layout.tsx → <AppProviders> → … → your component
```

Server Components cannot call these hooks. Extract interactive child as `"use client"` component.

---

### Scroll feels broken / jumpy

**Debug steps (in order):**

1. Set `enableSmoothScroll: false` in `src/config/site.ts`
2. Check if `useScrollRestoration` conflicts with anchor links
3. If using GSAP ScrollTrigger, ensure it's synced with Lenis instance
4. Check `prefers-reduced-motion` — animations should degrade

---

### ⌘K / Ctrl+K does nothing

1. Confirm `enableCommandPalette: true` in `src/config/site.ts`
2. Command palette **UI not built yet** — provider only toggles `isOpen` state
3. `useKeyboardShortcuts` only runs inside `PublicShell` / `PortalShell`
4. Check browser devtools → no other app capturing ⌘K

---

### Zustand state not persisting (session)

- Only `session-store` uses `persist` middleware
- Check localStorage key `session-store`
- Clear with: `localStorage.removeItem('session-store')`

### Zustand state persisting when it shouldn't (UI)

- `ui-store` is NOT persisted — if sidebar state survives refresh, you're reading wrong store

---

### Route 404

| Check | Action |
|-------|--------|
| URL matches `constants/routes.ts` | kebab-case, no typos |
| `page.tsx` exists in correct group | `(public)` vs `(portal)` |
| Dev server restarted after new folder | `npm run dev` |

**Note:** `/portal` maps to `(portal)/portal/page.tsx` — the `portal` folder segment IS in the URL.

---

### Build fails on import

| Error pattern | Likely fix |
|---------------|------------|
| `Can't resolve '@/…'` | Check `tsconfig.json` paths |
| `Module not found: three` | `npm install` |
| `You're importing a component that needs useState` | Add `"use client"` |

---

### Hydration mismatch

Common causes in this scaffold:
- `useMediaQuery` returns `false` on server, `true` on client — defer render until mounted
- `next-themes` — `suppressHydrationWarning` already on `<html>` in root layout
- Lenis wrapping body content — ensure children don't depend on scroll position at first paint

---

## 7. Intentional Gaps

These are **not bugs** — they are deferred to later prompts:

| Gap | Where it will go |
|-----|------------------|
| Navbar, Footer, Sidebar UI | `components/navigation/` |
| All section components | `sections/*/` |
| shadcn primitives | `npx shadcn@latest add …` → `components/ui/` |
| Command palette UI | `components/navigation/command-palette.tsx` |
| Toast UI rendering | Provider has state; no toast component mounted |
| Modal UI rendering | Provider has state; no modal component mounted |
| Auth middleware | `middleware.ts` (future) |
| API services | `src/services/` |
| Page transitions overlay | `components/overlays/page-transition.tsx` |
| Three.js scenes | `components/overlays/` via `lib/dynamic.ts` |
| `not-found.tsx` returns null | Replace with branded 404 in UI iteration |

---

## 8. Verification Checklist

Run after any structural change:

```bash
# 1. Types
npm run typecheck
# Expected: no output, exit 0

# 2. Production build
npm run build
# Expected: ✓ Compiled successfully, 27 routes listed

# 3. Dev server
npm run dev
# Expected: http://localhost:3000 — blank page (null pages)

# 4. Spot-check provider tree
# Open React DevTools → search for QueryClientProvider at root
```

**Build output reference (last known good):**

```
Route (app)                    Size   First Load JS
┌ ○ /                          184 B  103 kB
├ ○ /portal/overview           184 B  103 kB
… (27 routes total)
+ First Load JS shared by all  102 kB
```

---

## 9. Future Iteration Template

Copy this block at the top of this file when starting a new development session:

```markdown
### Iteration N — [Title]

**Date:** YYYY-MM-DD
**Prompt:** [prompt reference]
**Goal:** [one sentence]

**Files created/modified:**
- `path/to/file` — [why]

**Decisions:**
- [decision] — [rationale]

**Issues:**
- [symptom] → [cause] → [fix]

**Verification:**
- [ ] typecheck
- [ ] build
- [ ] manual test notes
```

---

## Changelog

| Date | Iteration | Summary |
|------|-----------|---------|
| 2025-06-27 | 1–12 | Initial scaffold — config, tokens, providers, stores, hooks, 27 routes, ARCHITECTURE.md |
| 2025-06-27 | 13 | Development log created |
| 2025-06-27 | 14 | **Prompt 1.5 — V1 MVP** — full UI, constants-driven content, `/rev` routes, 14 pages |
| 2025-06-27 | 15 | **Prompt #2** — Cinematic public experience (preloader, Phase Core, immersive sections) |

---

### Iteration 15 — Prompt #2: Cinematic Public Experience

**Date:** 2025-06-27  
**Goal:** Transform homepage from SaaS landing to flagship cinematic experience — without changing routing, constants, layouts, or dashboard.

#### New components

| File | Purpose |
|------|---------|
| `overlays/page-preloader.tsx` | First-visit sequence (~3.6s), `sessionStorage` gated |
| `overlays/phase-core.tsx` | Four-ring centerpiece, mouse parallax, orbiting particles |
| `overlays/ambient-background.tsx` | Gradients, noise, slow particles |
| `overlays/animated-counter.tsx` | Hero stat counters |
| `overlays/cinematic-media-placeholder.tsx` | Premium media placeholders |
| `buttons/magnetic-button.tsx` | Magnetic hover CTAs |
| `landing/ecosystem-interactive-section.tsx` | Interactive node graph |

#### Redesigned sections (same file paths)

Hero, pillars (full-viewport scenes), assessment (journey UI), coaches (cinematic cards), pricing (glass + animated borders), testimonials (before/after), community, final CTA ("IT'S TIME FOR CHANGE.").

#### Wiring

- `(public)/page.tsx` — full-bleed sections, added ecosystem interactive block
- `public-shell.tsx` — `<PagePreloader />` added
- `globals.css` — pillar glows, ring/orbit keyframes

#### Debug

| Symptom | Fix |
|---------|-----|
| Preloader repeats | `sessionStorage.removeItem('phase-rev-preloader-seen')` |
| Build fails while dev running | Stop `pnpm run dev` before `npm run build` |

---

**Date:** 2025-06-27  
**Prompt:** PROMPT 1.5 — Build Phase Rev V1 Frontend MVP  
**Goal:** Visually complete reviewable prototype — no backend, all content hardcoded in `src/constants/`

#### What changed (high level)

| Area | Before | After |
|------|--------|-------|
| Pages | `return null` shells | Full composed sections with motion |
| Navigation | Comment placeholders | Navbar, Footer, Rev sidebar + top nav |
| Content | Split across `config/` + `constants/` | **All in `src/constants/`** — no config folder |
| Member area | `/portal/*` (12 routes) | `/rev` + `/rev/overview` only (MVP scope) |
| Auth | Stub route in public layout | `/login` in `(auth)` layout — no navbar/footer |

#### Constants created (single source of truth)

| File | Contents |
|------|----------|
| `constants/hero.ts` | Home hero + pillar page heroes |
| `constants/pillars.ts` | Four pillars, programs, sports, meals, mental sessions |
| `constants/pricing.ts` | Membership tiers + feature comparison matrix |
| `constants/coaches.ts` | Coach profiles, featured list, testimonials |
| `constants/dashboard.ts` | Rev overview — progress cards, workout/nutrition summary, achievements, activity |
| `constants/assessment.ts` | Assessment preview + community preview copy |
| `constants/navigation.ts` | Nav items, footer links, rev sidebar, `siteMeta`, `featureFlags` |
| `constants/routes.ts` | Public + rev route map (trimmed from 27 to 14 routes) |

**Data flow rule (enforced):**
```
constants → page.tsx → section (props) → component (props)
```
Components never import constants directly.

#### Routes (MVP — 14 total)

**Public (marketing):**
- `/` — Home (8 sections)
- `/ecosystem` — Pillar map + connections
- `/physical-performance` — Programs, coaches, transformations
- `/athletic-performance` — Sports, psychology, elite features
- `/rev-nutrition` — Meals, macro rings, hydration
- `/mental-wellness` — Sessions, mood tracker, breathing animation
- `/coaches` — Full coach profiles with video placeholders
- `/pricing` — Glassmorphism tiers + comparison table

**Auth (minimal layout):**
- `/login` — Email, password, Google button (UI only)

**Rev (member preview):**
- `/rev` — Redirects to `/rev/overview`
- `/rev/overview` — Dashboard with progress, workout, nutrition, meditation streak, achievements

**Removed from MVP scope:**
- `/about`, `/signup`, `/assessment` (assessment is home section preview only)
- All `/portal/*` routes → redirect to `/rev/overview` via `next.config.ts`

#### Components built

| Directory | Key files |
|-----------|-----------|
| `layout/` | `Container`, `Section`, `SectionHeader` |
| `buttons/` | `CTAButton` |
| `cards/` | `GlassCard` |
| `overlays/` | `VideoPlaceholder`, `ImagePlaceholder` |
| `navigation/` | `Navbar`, `Footer`, `PublicShell`, `RevShell`, `RevSidebar`, `RevTopNav` |
| `skeletons/` | `Skeleton`, `PageSkeleton` |
| `ui/` | shadcn — `Button`, `Input`, `Card`, `Badge`, `Separator` |

#### Sections built

| Area | Sections |
|------|----------|
| `landing/` | Hero, PillarsPreview, AssessmentPreview, CommunityPreview, Testimonials, FinalCTA |
| `ecosystem/` | EcosystemMapSection (animated 2×2 grid + connection diagram) |
| `shared/` | PillarHeroSection (reused across pillar pages) |
| `physical/` | ProgramsGrid, TransformationSection |
| `athletic/` | SportsCards, AthleticFeatures |
| `nutrition/` | MealPlanCards, MacroViz (SVG rings), HydrationWidget |
| `mental/` | MeditationCards, MoodTracker (breathing animation) |
| `coaches/` | CoachesGrid, CoachProfiles |
| `pricing/` | PricingPreview, FeatureComparison |
| `login/` | LoginSection |
| `rev/` | ProgressCards, WorkoutSummary, Achievements, RecentActivity |

#### Layout architecture

```
Root layout (fonts + AppProviders)
├── (public)/layout → PublicShell (Navbar + Footer)
├── (auth)/layout   → passthrough (login fullscreen)
└── (rev)/layout    → RevShell (Sidebar + TopNav)
```

#### Decisions & rationale

1. **Removed `src/config/`** — Prompt 1.5 says no config folders; `siteMeta` and `featureFlags` moved to `constants/navigation.ts`.
2. **`(auth)` route group for login** — Login should not show marketing navbar/footer.
3. **Portal → Rev rename** — Matches prompt; old `/portal/*` URLs redirect permanently.
4. **Rev sidebar items disabled** — Only Overview is active in MVP; other items show at 40% opacity with `pointer-events-none`.
5. **Glassmorphism via CSS utilities** — `.glass`, `.glass-strong`, `.glow-green`, `.glow-cyan` in `globals.css`.
6. **Framer Motion** — Hero stagger, scroll-triggered section reveals (`whileInView`).
7. **Breathing animation** — Pure CSS/JS interval in `MoodTrackerSection` (no GSAP dependency for MVP).
8. **Macro rings** — Inline SVG in `MacroVizSection` (no Recharts yet — lighter bundle).

#### Issues during iteration

| Issue | Fix |
|-------|-----|
| Stale `.next/types` after deleting `(portal)/` | `rm -rf .next && npm run build` |
| `WorkoutSummarySectionProps` typo | Renamed to `WorkoutSummaryProps` |
| shadcn tokens missing | Added `--color-primary`, `--color-input`, etc. to `@theme inline` |

#### Verification (last known good)

```bash
rm -rf .next
npm run typecheck   # exit 0
npm run build       # 14 routes, ✓ compiled
npm run dev         # all routes return 200
```

Build output:
```
Route (app)                    Size   First Load JS
┌ ○ /                          2.35 kB  133 kB
├ ○ /rev/overview              1.84 kB  104 kB
… (14 routes total)
```

#### Intentional gaps (post-MVP)

- No real authentication — Sign In button is decorative
- No Supabase / API / database
- Rev sidebar links (Workouts, Nutrition, etc.) are placeholders
- Command palette disabled (`enableCommandPalette: false`)
- Page transitions flag exists but overlay not wired yet
- Video/image placeholders — no real media assets
- Legal footer links point to `#`

#### File touch map for debugging

| Symptom | Check |
|---------|-------|
| Wrong copy on a page | `src/constants/*.ts` then matching `page.tsx` |
| Nav link 404 | `constants/navigation.ts` + `constants/routes.ts` |
| Login has navbar | Should use `(auth)/layout.tsx` — not `(public)` |
| `/portal` 404 | Should redirect — check `next.config.ts` redirects |
| Rev sidebar all active | Only Overview href is real; others have `disabled: true` |
| Blank loading flash | `PageSkeleton` in `app/loading.tsx` |
| shadcn button unstyled | `globals.css` shadcn theme tokens |

---

### Iteration 17 — Header page UI polish pass

**Goal:** Match homepage quality on all header nav pages (`/ecosystem`, pillar pages, `/coaches`, `/pricing`).

#### Shared upgrades

- **`PillarHeroSection`** — Full-viewport hero (`min-h-screen`, `pt-16`), homepage-matching typography, optional `secondaryCta`
- **`FinalCtaSection`** — Fixed to honor `primaryCta` / `secondaryCta` props (was hardcoding wrong CTAs)

#### Page-by-page

| Route | Changes |
|-------|---------|
| `/ecosystem` | Alternating pillar layout with media placeholders, tag pills, explore links; dual hero + final CTAs |
| `/physical-performance` | Program cards with accent bars; before/after transformation with arrow; coach grid on muted bg |
| `/athletic-performance` | Sport cards with checkmark features; mental features with icon wells; anchor links |
| `/rev-nutrition` | Refined meal cards; new `NutritionDashboardSection` for macros + hydration |
| `/mental-wellness` | Session cards with play affordance; interactive mood tracker + breathing widget |
| `/coaches` | Alternating profile layout with media; section header; hero CTAs |
| `/pricing` | Hide self-referential compare link; highlighted Performance column in comparison table |

#### New file

- `src/sections/nutrition/nutrition-dashboard-section.tsx`

#### Verification

```bash
npm run typecheck   # exit 0
```

---

### Iteration 18 — Full-page UI engineering pass

**Goal:** Structured layouts, consistent card placement, and subtle professional motion across all header nav pages (not hero-only).

#### Motion system (new)

- `src/components/motion/` — `Reveal`, `RevealFade`, `Stagger`, `StaggerItem`, `AnimatedSectionHeader`
- Extended `src/animations/variants.ts` — viewport presets, slide variants, stagger speeds

#### Foundation upgrades

- **`GlassCard`** — lift + shadow on hover, 300ms transitions
- **`CinematicMediaPlaceholder`** — radial gradient, play affordance, bottom label overlay
- **`SectionHeader`** — accent divider line, increased bottom spacing (`mb-14`)
- **`FinalCtaSection`** — contained surface card + scroll reveal

#### Section upgrades (all header pages)

| Area | Enhancements |
|------|--------------|
| Ecosystem | Divided pillar rows, index badges, framed media, slide-in pairs, footer callout card |
| Physical | Staggered program grid with meta pills, before/after stats row, phased cards |
| Athletic | Full-height sport cards, numbered feature cards, stagger reveals |
| Nutrition | Meal macro layout, live-sync macro rings, aligned dashboard grid |
| Mental | Play-hover session cards, animated mood feedback, breathing ring animation |
| Coaches | Alternating profile slides, pillar badges, grid with profile links |
| Pricing | Elevated recommended tier, staggered cards, animated comparison rows |

#### Verification

```bash
npm run typecheck   # exit 0
```

---

### Iteration 19 — Site-wide subtle motion pass

**Goal:** Cohesive, natural animations across all pages — scroll reveals, staggers, progress fills, page transitions.

#### Motion system

- `RevealSlide` — alternating left/right content entrance
- `PageTransition` — soft fade on route change (public shell)
- `ProgressFill` — animated progress bars on scroll
- `heroContainer` — staggered hero text sequence
- All motion primitives respect `prefers-reduced-motion`
- `AnimatedSectionHeader` — divider line grows in on scroll

#### Coverage

- Homepage: hero stat counters, pillars, ecosystem tabs (`layoutId`), assessment steps, community, testimonials
- Sub-pages: pillar heroes staggered, ecosystem slides, macro rings draw-in, hydration bar fill
- Footer + login: staggered columns, form reveal
- CTAs: subtle scale on hover/active

---

*Last updated: 2025-06-27*

---

### Iteration 20 — V2 documentation sync + feature polish

**Date:** 2026-07-01  
**Goal:** Align product docs with shipped UI — regional SVG globe, interactive assessment, branding, homepage order.

#### Regional nutrition globe

| File | Change |
|------|--------|
| `components/globe/svg-globe.tsx` | SVG orthographic globe — drag rotate, ocean/land fills, country highlights |
| `components/globe/meal-recommendation-globe.tsx` | Shell + region readout |
| `lib/world-map.ts` | d3-geo paths, `getCountryIdsForRegion()` from Natural Earth |
| `constants/nutrition-regions.ts` | 14 regions with meals |
| `constants/nutrition-region-coverage.ts` | Lat/lng clusters per region |
| `sections/nutrition/regional-meals-section.tsx` | Two-column layout, chevron prev/next, scrollable meal panel |

**Removed:** Cobe WebGL globe (`cobe-globe.tsx`, `lib/geo.ts`, `cobe` package).

**Deps added:** `d3-geo`, `topojson-client`, `world-atlas`.

#### Homepage assessment wizard

| File | Change |
|------|--------|
| `sections/landing/assessment-preview-section.tsx` | 4-step BMI-style wizard (metrics → target/goal → activity → results) |
| `lib/bmi.ts` | BMI calculation, categories, gauge percent |
| `constants/assessment.ts` | Goals, activity levels, step metadata |

#### Copy & layout

- `siteMeta.tagline` → **Built for your next phase**
- `homeHero.badge` → **Performance membership**
- Homepage order: Pillars → **Assessment** → Ecosystem (assessment moved above ecosystem)
- Removed regional meals footer banner (“Plans adapt to local ingredients…”)

#### Documentation

- Created **CLIENT_GUIDE_V2.md** (client-facing, current)
- Updated **ARCHITECTURE.md**, **README.md**, **DEVELOPMENT_LOG.md**
- **CLIENT_GUIDE_V1.md** superseded — kept for history

#### Verification

```bash
pnpm run typecheck   # exit 0
pnpm run dev         # / and /rev-nutrition#regional
```

---

*Last updated: 2026-07-01*

---

### Iteration 21 — Frontend member auth, user data & preview gates

**Date:** 2026-07-23  
**Goal:** Segregate user-specific UI from public marketing; demo sign-in for validation; document backend integration path.

#### Auth layer

| File | Purpose |
|------|---------|
| `constants/test-auth.ts` | Demo credentials + test user object |
| `lib/auth.ts` | `validateMemberCredentials()` stub |
| `stores/session-store.ts` | Persisted session (Zustand) |
| `sections/login/login-section.tsx` | Working login + demo credential helper |
| `components/navigation/rev-auth-guard.tsx` | Protects `/rev/*` routes |
| `hooks/use-member-access.ts` | `useMemberAccess()`, `useUserProfile()` |

#### User data layer

| File | Purpose |
|------|---------|
| `types/user-profile.ts` | `UserProfileData`, `SavedAssessment`, etc. |
| `stores/user-data-store.ts` | Per-user profile in localStorage (`phase-rev-user-data`) |

#### UI gating

| File | Purpose |
|------|---------|
| `components/membership/member-preview-gate.tsx` | Blur + CTA overlay for visitors |

#### Gated sections

- Nutrition hero dashboard, regional meal panel, nutrition command center
- Assessment results (step 4)
- Mental mood tracker
- Rev overview (route-level auth)

#### Documentation

- **FRONTEND_BACKEND_INTEGRATION.md** — canonical frontend ↔ backend integration reference
- Updated README, ARCHITECTURE, CLIENT_GUIDE_V2, DEVELOPMENT_LOG

#### Demo account

- Email: `demo@phaserev.com` / Password: `demo1234`

#### Verification

```bash
pnpm run typecheck   # exit 0
```

---

*Last updated: 2026-07-23*
