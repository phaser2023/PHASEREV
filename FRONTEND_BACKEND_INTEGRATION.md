# Phase Rev — Frontend ↔ Backend Integration Guide

> **Canonical reference for connecting this codebase to a real backend.**  
> Cursor and developers: read this file before wiring auth, APIs, or database models.

**Project:** Phase Rev V2 (Next.js 15, TypeScript, Zustand, TanStack Query scaffold)  
**Current state:** Frontend-only demo auth + localStorage profile data  
**Last updated:** July 2026

**Related docs:** [ARCHITECTURE.md](./ARCHITECTURE.md) · [DEVELOPMENT_LOG.md](./DEVELOPMENT_LOG.md) · [CLIENT_GUIDE_V2.md](./CLIENT_GUIDE_V2.md)

---

## Table of contents

1. [Quick reference](#1-quick-reference)
2. [Architecture today vs target](#2-architecture-today-vs-target)
3. [Where to connect backend — section by section](#3-where-to-connect-backend--section-by-section)
4. [What to store in the backend](#4-what-to-store-in-the-backend)
5. [What stays in frontend constants (do not store per user)](#5-what-stays-in-frontend-constants-do-not-store-per-user)
6. [Frontend files → backend replacement map](#6-frontend-files--backend-replacement-map)
7. [Suggested API endpoints](#7-suggested-api-endpoints)
8. [Suggested database schema](#8-suggested-database-schema)
9. [Integration phases (step-by-step)](#9-integration-phases-step-by-step)
10. [TypeScript types to keep in sync](#10-typescript-types-to-keep-in-sync)
11. [Auth flow — current and target](#11-auth-flow--current-and-target)
12. [Member gating (`MemberPreviewGate`)](#12-member-gating-memberpreviewgate)
13. [Demo account (remove in production)](#13-demo-account-remove-in-production)
14. [Debugging localStorage](#14-debugging-localstorage)
15. [Known gaps to wire later](#15-known-gaps-to-wire-later)

---

## 1. Quick reference

| Question | Answer |
|----------|--------|
| Where is auth stubbed? | `src/lib/auth.ts`, `src/constants/test-auth.ts`, `src/sections/login/login-section.tsx` |
| Where is user data stored now? | `src/stores/user-data-store.ts` → localStorage key `phase-rev-user-data` |
| Where is session stored now? | `src/stores/session-store.ts` → localStorage key `session-store` |
| How do components read member data? | `useUserProfile()` and `useMemberAccess()` in `src/hooks/use-member-access.ts` |
| Where to add API calls? | Create `src/services/` (e.g. `auth.service.ts`, `profile.service.ts`) |
| Where are routes protected? | `src/components/navigation/rev-auth-guard.tsx` (+ add `middleware.ts` later) |
| Demo login | `demo@phaserev.com` / `demo1234` |

---

## 2. Architecture today vs target

### Today (frontend preview)

```
┌─────────────────────────────────────────────────────────┐
│  UI sections (nutrition, assessment, rev dashboard…)   │
└───────────────────────────┬─────────────────────────────┘
                            │
              useMemberAccess() / useUserProfile()
                            │
        ┌───────────────────┴───────────────────┐
        ▼                                       ▼
 session-store                          user-data-store
 (localStorage)                         (localStorage)
        │                                       │
        ▼                                       ▼
 validateMemberCredentials()            ensureProfile / saveAssessment / setMood
 (hardcoded demo user)                  (per-userId in browser)
```

### Target (with backend)

```
┌─────────────────────────────────────────────────────────┐
│  UI sections — keep as-is; change data hooks only       │
└───────────────────────────┬─────────────────────────────┘
                            │
              useMemberAccess() / useUserProfile()
                            │
        ┌───────────────────┴───────────────────┐
        ▼                                       ▼
 session-store                          TanStack Query
 (user + token from API)                useQuery / useMutation
        │                                       │
        ▼                                       ▼
 services/auth.service.ts               services/profile.service.ts
        │                                       │
        └───────────────────┬───────────────────┘
                            ▼
                     Your REST/GraphQL API
                            ▼
                     Database (Postgres, Supabase, etc.)
```

**Rule:** UI sections should not call `fetch` directly. All HTTP goes through `src/services/`.

---

## 3. Where to connect backend — section by section

This table is the **primary map** for integration. Each row = one place in the product where backend data replaces frontend stubs.

| # | UI location | File | Visitor | Member today | Connect backend | API / store action |
|---|-------------|------|---------|--------------|-----------------|-------------------|
| 1 | **Login** | `src/sections/login/login-section.tsx` | Form | Demo credentials | **Replace** `validateMemberCredentials()` | `POST /auth/login` |
| 2 | **Sign out** | `src/hooks/use-member-access.ts` | — | Clears session | **Add** logout API call | `POST /auth/logout` |
| 3 | **Route guard** | `src/components/navigation/rev-auth-guard.tsx` | Redirect | Session check | **Add** token validation | `middleware.ts` or verify JWT |
| 4 | **Navbar auth** | `src/components/navigation/navbar.tsx` | Sign in CTA | Name + sign out | No change if hooks updated | Session from API |
| 5 | **Nutrition hero dashboard** | `src/sections/nutrition/nutrition-hero-section.tsx` | Blurred | `profile.nutrition` | **Load** on login | `GET /users/me/profile` |
| 6 | **Regional meal panel** | `src/sections/nutrition/regional-meals-section.tsx` | Blurred | Full panel | **Save** region preference | `PATCH /users/me/nutrition/region` |
| 7 | **Nutrition command center** | `src/sections/nutrition/nutrition-dashboard-section.tsx` | Blurred | Macros + meal log | **Load + patch** nutrition | `GET/PATCH /users/me/nutrition` |
| 8 | **Assessment wizard** | `src/sections/landing/assessment-preview-section.tsx` | Steps 1–3 public | Step 4 saves | **Persist** assessment | `PUT /users/me/assessment` |
| 9 | **Mood tracker** | `src/sections/mental/mood-tracker-section.tsx` | Blurred | Logs mood | **Persist** daily mood | `POST /users/me/mood` |
| 10 | **Rev overview** | `src/sections/rev/rev-overview-content.tsx` | Blocked | Dashboard | **Load** dashboard stats | `GET /users/me/dashboard` |
| 11 | **Rev macros widget** | Same + `macro-viz-section.tsx` | — | From profile | Same as #7 | Nutrition slice of profile |
| 12 | **Member gating** | `src/components/membership/member-preview-gate.tsx` | Blur overlay | Pass-through | **Change** `isMember` logic | Check auth + subscription tier |

### Still public — no per-user backend (marketing)

These use `src/constants/` only. Later move to CMS, not user DB:

- Homepage hero, pillars, ecosystem, coaches grid, pricing, testimonials, community preview  
- Nutrition: meal plan cards, journey steps, expert section, lead CTA  
- Pillar pages (physical, athletic, mental sessions list)  
- Regional globe **catalog** (`nutrition-regions.ts`) — public meal templates; user **selection** is per-user (row #6)

---

## 4. What to store in the backend

Store anything that is **user-specific** or **changes over time**. Mirror the frontend type `UserProfileData` in `src/types/user-profile.ts`.

### 4.1 User account (auth table)

| Field | Type | Notes |
|-------|------|-------|
| `id` | UUID / string | Primary key; maps to frontend `User.id` |
| `email` | string | Unique |
| `display_name` | string | Shown in Rev top nav |
| `role` | enum | `visitor` \| `member` \| `admin` |
| `avatar_url` | string? | Optional |
| `password_hash` | string | Server only — never sent to client |
| `created_at` | timestamp | |

### 4.2 Assessment (one row per user, or history table)

| Field | Type | Source |
|-------|------|--------|
| `user_id` | FK | |
| `unit_system` | `metric` \| `imperial` | Assessment step 1 |
| `height_cm` | number | Step 1 |
| `weight_kg` | number | Step 1 |
| `age` | number | Step 1 |
| `target_weight_kg` | number | Step 2 |
| `goal_id` | string | Step 2 — see `constants/assessment.ts` |
| `activity_id` | string | Step 3 |
| `bmi` | number | Computed server-side or trust client |
| `completed_at` | timestamp | Step 4 submit |

**Frontend write today:** `saveAssessment()` in `user-data-store.ts` when member completes step 4.

### 4.3 Nutrition profile (one row per user)

| Field | Type | Notes |
|-------|------|-------|
| `user_id` | FK | |
| `calories_current` | number | Updated when user logs meals |
| `calories_target` | number | From assessment / coach |
| `protein_current` | number | |
| `protein_target` | number | |
| `carbs_current` | number | |
| `carbs_target` | number | |
| `fat_current` | number | |
| `fat_target` | number | |
| `hydration_current` | number | |
| `hydration_target` | number | |
| `hydration_unit` | string | e.g. `"L"` |
| `selected_region_id` | string | Matches `nutrition-regions.ts` id |

### 4.4 Meal log (many rows per user per day)

| Field | Type | Notes |
|-------|------|-------|
| `id` | UUID | |
| `user_id` | FK | |
| `meal_name` | string | |
| `logged_at` | time / timestamp | Display as "7:42 AM" |
| `calories` | number | |
| `logged` | boolean | Planned vs completed |

**Frontend write today:** `updateMealLog()` exists but UI not wired yet — implement when backend is ready.

### 4.5 Mood (one row per user per day)

| Field | Type | Notes |
|-------|------|-------|
| `user_id` | FK | |
| `mood_id` | string | `great` \| `good` \| `okay` \| `low` \| `stressed` |
| `date` | date | YYYY-MM-DD |

**Frontend write today:** `setMood()` in mood tracker section.

### 4.6 Dashboard aggregates (computed or cached)

| Field | Type | Notes |
|-------|------|-------|
| `user_id` | FK | |
| `streak` | number | Consecutive active days |
| `weekly_goal_percent` | number | 0–100 |

**Frontend read today:** Rev overview meditation card + streak badge.  
**Also still mock:** `progressCards`, `achievements`, `recentActivity` in `constants/dashboard.ts` — wire to backend when those features exist.

### 4.7 Subscription / billing (future)

| Field | Type | Notes |
|-------|------|-------|
| `user_id` | FK | |
| `tier_id` | string | `essential` \| `performance` \| `elite` |
| `status` | string | `active` \| `trialing` \| `canceled` |
| `stripe_customer_id` | string? | |
| `current_period_end` | timestamp | |

Used to upgrade `isMember` from "logged in" to "paid member".

---

## 5. What stays in frontend constants (do not store per user)

| Constant file | Contents | Future |
|---------------|----------|--------|
| `src/constants/navigation.ts` | Nav, footer, site meta | CMS |
| `src/constants/hero.ts` | Hero copy | CMS |
| `src/constants/pillars.ts` | Pillar definitions, programs | CMS |
| `src/constants/nutrition-regions.ts` | 14 regions + sample meals | CMS / catalog API (shared) |
| `src/constants/nutrition-page.ts` | Page copy, meal plan templates | CMS |
| `src/constants/coaches.ts` | Coach profiles | CMS |
| `src/constants/pricing.ts` | Tiers, comparison | CMS + Stripe |
| `src/constants/assessment.ts` | Goal/activity labels (IDs stay stable) | CMS for copy only |
| `src/constants/dashboard.ts` | Fallback demo stats for blurred UI | Remove when API live |

**Data flow rule (keep):** `constants → page.tsx → section (props) → component` for marketing.  
**Member data flow (target):** `API → TanStack Query → hook → section`.

---

## 6. Frontend files → backend replacement map

| Frontend file | Action when integrating |
|---------------|----------------------|
| `src/constants/test-auth.ts` | **Delete** or gate behind `NODE_ENV=development` |
| `src/lib/auth.ts` | **Replace** with call to `services/auth.service.ts` |
| `src/stores/session-store.ts` | **Keep** — store `user` + `accessToken` from API response |
| `src/stores/user-data-store.ts` | **Deprecate** — replace reads with TanStack Query; optional offline cache |
| `src/hooks/use-member-access.ts` | **Update** `signOut` to call API; `isMember` may check subscription |
| `src/hooks/use-member-access.ts` → `useUserProfile()` | **Replace** with `useQuery({ queryKey: ['profile', userId], queryFn: fetchProfile })` |
| `src/services/index.ts` | **Implement** — currently stubs |
| `src/sections/login/login-section.tsx` | **Update** submit handler only |
| `src/components/navigation/rev-auth-guard.tsx` | **Enhance** — validate token, refresh session |
| `middleware.ts` (create) | **Add** — protect `/rev/*` server-side |

### Recommended new service files

```
src/services/
├── auth.service.ts       # login, logout, refresh, getSession
├── profile.service.ts    # getProfile, updateAssessment, updateNutrition, logMood
└── index.ts              # re-export
```

Example shape (implement when API exists):

```typescript
// src/services/profile.service.ts
import type { UserProfileData, SavedAssessment } from "@/types/user-profile";

const API = process.env.NEXT_PUBLIC_API_URL;

export async function fetchProfile(accessToken: string): Promise<UserProfileData> {
  const res = await fetch(`${API}/users/me/profile`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) throw new Error("Failed to load profile");
  return res.json();
}

export async function saveAssessmentApi(
  accessToken: string,
  data: SavedAssessment,
): Promise<void> {
  await fetch(`${API}/users/me/assessment`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
}
```

Then in `assessment-preview-section.tsx`, replace:

```typescript
saveAssessment(user.id, assessmentData);
```

with:

```typescript
await saveAssessmentApi(token, assessmentData);
queryClient.invalidateQueries({ queryKey: ["profile"] });
```

---

## 7. Suggested API endpoints

Base URL: `NEXT_PUBLIC_API_URL` (e.g. `https://api.phaserev.com/v1`)

### Auth

| Method | Path | Body | Response |
|--------|------|------|----------|
| POST | `/auth/login` | `{ email, password }` | `{ user, accessToken, refreshToken? }` |
| POST | `/auth/logout` | — | `{ ok: true }` |
| POST | `/auth/refresh` | `{ refreshToken }` | `{ accessToken }` |
| GET | `/auth/me` | — | `{ user }` |

### Profile (authenticated)

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/users/me/profile` | Full `UserProfileData` shape |
| PUT | `/users/me/assessment` | Save assessment |
| PATCH | `/users/me/nutrition` | Update macros, hydration, meal log |
| PATCH | `/users/me/nutrition/region` | `{ selectedRegionId }` |
| POST | `/users/me/mood` | `{ moodId, date }` |
| GET | `/users/me/dashboard` | Streak, progress cards, activity feed |

### Public catalog (optional — can stay constants initially)

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/catalog/nutrition-regions` | Region + meal templates |
| GET | `/catalog/coaches` | Coach list |
| GET | `/catalog/pricing` | Tiers |

---

## 8. Suggested database schema

```sql
-- Users & auth
users (id, email, display_name, role, avatar_url, password_hash, created_at)

-- Member profile slices
assessments (user_id PK/FK, unit_system, height_cm, weight_kg, age,
             target_weight_kg, goal_id, activity_id, bmi, completed_at)

nutrition_profiles (user_id PK/FK, calories_current, calories_target,
                    protein_current, protein_target, carbs_current, carbs_target,
                    fat_current, fat_target, hydration_current, hydration_target,
                    hydration_unit, selected_region_id)

nutrition_meal_logs (id, user_id, meal_name, logged_at, calories, logged)

mood_entries (id, user_id, mood_id, date, UNIQUE(user_id, date))

dashboard_stats (user_id PK/FK, streak, weekly_goal_percent)
-- Or compute streak from activity/events table

subscriptions (user_id, tier_id, status, stripe_customer_id, current_period_end)
```

**ID alignment:** Keep `goal_id`, `activity_id`, `mood_id`, and region `id` values identical to frontend constants until you ship a CMS with slug migration.

---

## 9. Integration phases (step-by-step)

### Phase 1 — Auth (do this first)

1. Create backend login endpoint returning `{ user, accessToken }`.
2. Add `src/services/auth.service.ts`.
3. Update `login-section.tsx` to call service instead of `validateMemberCredentials`.
4. Extend `session-store` with optional `accessToken: string | null`.
5. Add `middleware.ts` to protect `/rev/:path*`.
6. Update `rev-auth-guard.tsx` to verify session/token after hydration.
7. Implement logout API in `signOut()`.

**Do not remove UI gates yet** — they still work on `isAuthenticated`.

### Phase 2 — Profile read

1. Implement `GET /users/me/profile` returning `UserProfileData` JSON.
2. Add `fetchProfile()` in `profile.service.ts`.
3. Replace `useUserProfile()` body with TanStack Query.
4. On login success: `queryClient.prefetchQuery(['profile', user.id])`.
5. Remove or shrink `ensureProfile()` / demo seed in production.

**Sections that immediately benefit:** nutrition hero, nutrition dashboard, rev overview.

### Phase 3 — Profile write

Wire each mutation to the section that already calls the store:

| Section | Store method today | API |
|---------|-------------------|-----|
| Assessment step 4 | `saveAssessment` | `PUT /users/me/assessment` |
| Mood tracker | `setMood` | `POST /users/me/mood` |
| Regional meals (future) | `setSelectedRegion` | `PATCH .../region` |
| Meal log (future) | `updateMealLog` | `PATCH .../nutrition` |

Use `useMutation` + invalidate `['profile']` on success.

### Phase 4 — Dashboard & activity

1. Move `progressCards`, `achievements`, `recentActivity` from constants to API.
2. Update `rev-overview-content.tsx` to fetch dashboard endpoint.
3. Move `nutritionWeeklyTrend` to API or compute from meal logs.

### Phase 5 — Billing

1. Add subscription check to `useMemberAccess().isMember`.
2. Connect `/pricing` CTAs to Stripe Checkout.
3. Optional: tier-based gates inside `MemberPreviewGate`.

### Phase 6 — Cleanup

1. Remove `test-auth.ts` and demo credential UI from login.
2. Remove `user-data-store` persist (or keep as offline cache).
3. Update `CLIENT_GUIDE_V2.md` and this file.

---

## 10. TypeScript types to keep in sync

| Frontend type | File | Backend contract |
|---------------|------|------------------|
| `User` | `src/types/index.ts` | Auth responses |
| `UserProfileData` | `src/types/user-profile.ts` | `GET /users/me/profile` |
| `SavedAssessment` | `src/types/user-profile.ts` | Assessment PUT body |
| `MealLogEntry` | `src/types/user-profile.ts` | Meal log array items |
| `MacroTarget` | `src/types/user-profile.ts` | `{ current, target }` pairs |

**Tip:** Generate shared types from OpenAPI or Zod schema once backend exists.

---

## 11. Auth flow — current and target

### Current

```
/login → validateMemberCredentials() → setUser() → ensureProfile()
       → redirect returnUrl → RevAuthGuard → render /rev/*
```

### Target

```
/login → POST /auth/login → setUser() + setToken()
       → prefetch profile query → redirect returnUrl
       → middleware validates cookie/JWT → RevAuthGuard → render /rev/*
/sign out → POST /auth/logout → clearSession() → redirect /
```

---

## 12. Member gating (`MemberPreviewGate`)

**File:** `src/components/membership/member-preview-gate.tsx`

- **Visitors:** children rendered blurred + overlay with Sign in / View memberships.
- **Members:** children rendered normally.

**Do not remove this component** when backend ships. Only change how `isMember` is computed:

```typescript
// Today
const isMember = isAuthenticated && user !== null;

// Future
const isMember = isAuthenticated && subscription?.status === "active";
```

---

## 13. Demo account (remove in production)

| Email | Password | User ID |
|-------|----------|---------|
| `demo@phaserev.com` | `demo1234` | `test-member-001` |

Defined in `src/constants/test-auth.ts`. Seed profile in `user-data-store.ts` → `createTestMemberSeed()`.

---

## 14. Debugging localStorage

| Key | Purpose |
|-----|---------|
| `session-store` | Logged-in user |
| `phase-rev-user-data` | Per-user profile blobs |

Reset demo state in browser console:

```javascript
localStorage.removeItem("session-store");
localStorage.removeItem("phase-rev-user-data");
location.reload();
```

---

## 15. Known gaps to wire later

| Gap | Store method exists? | UI wired? |
|-----|---------------------|-----------|
| Meal log editing | `updateMealLog` | No |
| Save selected region | `setSelectedRegion` | No |
| Weekly trend chart | — | Uses static constant |
| Progress cards / achievements / activity | — | Uses `constants/dashboard.ts` |
| Signup / password reset | — | No |
| Google OAuth | — | Removed from UI |

---

## Cursor instructions (for future sessions)

When the user asks to **connect backend**, **add API**, **Supabase**, **auth**, or **persist user data**:

1. Read this file first.
2. Identify the UI section in [§3](#3-where-to-connect-backend--section-by-section).
3. Add service function in `src/services/` — do not fetch from components.
4. Replace `user-data-store` writes with `useMutation`; replace reads with `useQuery`.
5. Keep `UserProfileData` shape stable or update `src/types/user-profile.ts` + backend together.
6. Do not move marketing copy into the database unless explicitly requested.
7. Follow [§9 integration phases](#9-integration-phases-step-by-step) in order: Auth → Profile read → Profile write → Dashboard → Billing.

---

*This is the single source of truth for Phase Rev frontend ↔ backend integration.*
