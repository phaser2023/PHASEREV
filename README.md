# Phase-Rev

Premium wellness platform frontend — **V1 MVP (hardcoded review build)**.

## Documentation

| Doc | Purpose |
|-----|---------|
| [ARCHITECTURE.md](./ARCHITECTURE.md) | System design — layouts, state, routing, conventions |
| [DEVELOPMENT_LOG.md](./DEVELOPMENT_LOG.md) | Iteration history, decisions, issues, debugging guide |

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run typecheck
npm run build
```

## MVP routes

| Route | Page |
|-------|------|
| `/` | Home — hero, pillars, assessment, coaches, pricing, community, testimonials |
| `/ecosystem` | Four-pillar ecosystem map |
| `/physical-performance` | Programs, coaches, transformations |
| `/athletic-performance` | Sports cards, psychology, reaction training |
| `/rev-nutrition` | Meal plans, macros, hydration |
| `/mental-wellness` | Meditation, mood tracker, breathing |
| `/coaches` | Coach profiles with credentials |
| `/pricing` | Membership tiers + feature comparison |
| `/login` | Auth UI only (no backend) |
| `/rev/overview` | Member dashboard preview |

**Content:** All copy lives in `src/constants/` — pages import constants, sections receive props.

**Not in MVP:** Supabase, auth, APIs, admin, config system.
