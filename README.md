# Phase-Rev

Premium wellness platform frontend — **V2 MVP (hardcoded review build)**.

## Documentation

| Doc | Purpose |
|-----|---------|
| [CLIENT_GUIDE_V2.md](./CLIENT_GUIDE_V2.md) | **Current** client guide — pages, sections, what's interactive |
| [CLIENT_GUIDE_V1.md](./CLIENT_GUIDE_V1.md) | Archived V1 guide |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | System design — layouts, globe, assessment, routing |
| [DEVELOPMENT_LOG.md](./DEVELOPMENT_LOG.md) | Iteration history, decisions, debugging |

## Quick start

```bash
pnpm install
pnpm run dev      # http://localhost:3000
pnpm run typecheck
pnpm run build
```

## MVP routes

| Route | Page |
|-------|------|
| `/` | Home — hero, pillars, **assessment wizard**, ecosystem, coaches, pricing, community, testimonials |
| `/ecosystem` | Four-pillar ecosystem map |
| `/physical-performance` | Programs, coaches, transformations |
| `/athletic-performance` | Sports cards, psychology, reaction training |
| `/rev-nutrition` | **Regional globe**, meal plans, macros, hydration |
| `/mental-wellness` | Meditation, mood tracker, breathing |
| `/coaches` | Coach profiles with credentials |
| `/pricing` | Membership tiers + feature comparison |
| `/login` | Auth UI only (no backend) |
| `/rev/overview` | Member dashboard preview |

**Content:** All copy lives in `src/constants/` — pages import constants, sections receive props.

**Interactive previews (V2):** Homepage assessment wizard (4 steps, no save); nutrition regional SVG globe (14 regions).

**Not in MVP:** Supabase, auth, APIs, admin, config system, saved assessment results.
