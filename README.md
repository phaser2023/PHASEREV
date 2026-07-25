# Phase-Rev

Premium wellness platform frontend — **V2 MVP (hardcoded review build)**.

## Documentation

| Doc | Purpose |
|-----|---------|
| [CLIENT_GUIDE_V2.md](./CLIENT_GUIDE_V2.md) | **Current** client guide — pages, sections, what's interactive |
| [FRONTEND_BACKEND_INTEGRATION.md](./FRONTEND_BACKEND_INTEGRATION.md) | **Connect frontend to backend** — sections, storage, API, phases |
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

**Interactive previews (V2):** Homepage assessment wizard; nutrition regional SVG globe; **demo member sign-in** for personalized data.

**Member preview:** Demo login (`demo@phaserev.com` / `demo1234`) unlocks gated UI and stores profile data in browser localStorage until backend is connected. See [FRONTEND_BACKEND_INTEGRATION.md](./FRONTEND_BACKEND_INTEGRATION.md).

**Not in MVP:** Real backend API, database, payments, production auth.
