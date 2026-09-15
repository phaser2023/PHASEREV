# PHASEREV Training System — Client Overview

## What this is

We redesigned the **Workouts** area inside Rev into a serious **personal training system**.

It is built for people who actually train — mainly **gym** and **calisthenics**.

The goal is simple:

> Help the user know what to train today, log it fast, see if they’re getting stronger, and know what to do next.

It is **not** a calorie app, social feed, or generic fitness dashboard.

---

## The core idea

Everything follows one loop:

**Plan → Train → Log → Analyze → Progress → Adapt**

In plain language:

1. See today’s workout  
2. Start training  
3. Log sets quickly  
4. Rest between sets  
5. Finish the session  
6. Review progress and insights  
7. Prepare the next session  

---

## How the product is organized

Inside `/rev/workouts`, the user moves through these sections:

| Section | Purpose |
|--------|---------|
| **Workouts** | Today’s session and live training |
| **Progress** | Strength, volume, PRs, consistency |
| **Exercises** | Full exercise library |
| **Routines** | Build and reuse training plans |
| **Body** | Weight, measurements, photos (supporting data) |
| **Insights** | Smart training recommendations |

The workout stays primary.  
Body tracking and insights support training — they don’t compete with it.

---

## What the user experiences

### 1. Today’s training (home screen)

When they open Workouts, they immediately see:

- What they’re training today (example: **PUSH / STRENGTH**)
- Focus muscles (example: Chest + Shoulders)
- Time, exercise count, and sets
- A clear button: **Start workout →**

They should not need to hunt for the workout.

---

### 2. Today’s workout list

Before starting, they can review each exercise with:

- Exercise name  
- Muscle + equipment  
- Sets and reps  
- **Previous performance** (what they did last time)  
- **Today’s target** (what they should attempt now)  
- **Watch form** for technique  

This is the progressive overload idea from apps like Hevy:  
always compare *last time* vs *today’s target*.

---

### 3. Active workout mode

When they tap **Start workout**, the screen becomes focused on logging.

They see:

- Workout name  
- Live timer  
- Completed sets vs total sets  
- Current volume  
- Current exercise  

For each set they can quickly enter:

- Weight  
- Reps  
- RIR (how many reps left in reserve)  

Then mark the set complete.

If they beat previous performance, the system can show subtle feedback like:

- Target hit  
- Weight PR  
- Rep PR  

No loud gamification — just clear training feedback.

---

### 4. Rest timer

After completing a set, a rest timer starts automatically.

Controls:

- +30 seconds  
- −30 seconds  
- Pause  
- Skip  

Rest time can differ by exercise (compound lifts usually need longer rest than isolation work).

---

### 5. Session complete

When they finish, they get a clean summary:

- Duration  
- Sets completed  
- Total volume  
- PRs hit  
- Consistency / streak  

Then they can:

- View the session details  
- Move toward the next session  

The completed workout is also saved into **history**.

---

### 6. Weekly view + recent history

Users can see:

- This week’s schedule (Push / Pull / Legs / Rest)  
- Which days are done  
- Which day is today  
- Recent sessions with time, sets, and volume  

Clicking a past workout opens a full summary of what was lifted.

---

### 7. Progress

This answers the question: **Am I getting stronger?**

It shows:

- Total volume  
- Workouts / sets / training time  
- Volume trends over time  
- Strength progress (example: bench press)  
- Muscle distribution (what’s trained most / least)  
- Consistency streak + monthly activity  
- Personal records (weight, reps, estimated 1RM)

This is presented as a training system, not a spreadsheet of random cards.

---

### 8. Exercise library

Users can browse:

- **Gym** exercises  
- **Calisthenics** exercises  

They can filter by muscle, search by name/equipment, and mark favorites.

Each exercise can open:

- Form video / technique cues  
- Previous performance  
- Target  
- Personal record  
- Estimated 1RM  
- Muscle impact  

---

### 9. Routines

Users can create reusable plans (example: **PUSH A**).

A routine includes:

- Name  
- Gym or calisthenics  
- Days per week  
- Exercises with sets, reps, RIR, and rest  

They can apply a routine as **today’s workout**.

---

### 10. Body (supporting only)

This includes useful body tracking without turning PHASEREV into MyFitnessPal:

- Body weight trend  
- Measurements  
- Progress photo placeholders  
- Steps / water as secondary metrics  

Nutrition can be connected later. It is not the center of this product.

---

### 11. Insights

Instead of a fake chatbot, users get practical training insights such as:

- Bench volume is trending up  
- Pulling volume is behind pushing  
- Recent sessions are progressively harder  
- New PRs this month  
- Specific recommendation for next session  

These are structured from training patterns and designed so a real AI layer can plug in later.

---

## What makes this different

We combined the strongest ideas from major fitness apps, without copying their look:

- **Hevy-style strength tracking** — previous vs target, PRs, rest timer, history  
- **Arrow-style intelligence** — muscle balance, consistency, next-session guidance  
- **MyFitnessPal-style body progress** — weight/measurements as support, not the main product  

All of this sits inside the existing **PHASEREV** look:

- Dark, premium, technical  
- Cyan accents  
- Compact, data-rich UI  
- Gym / calisthenics first  

---

## How it works technically (simple version)

- Built inside the current Rev app (no platform rebuild)
- Uses the existing dark PHASEREV design language
- Workout logging works in the app today with structured training data
- Completing a workout updates local history and session summary
- Ready to connect to a real backend / AI layer later without redesigning the product

---

## What a user can answer in seconds

After using this system, a member should be able to answer:

1. What am I training today?  
2. What should I lift?  
3. What did I do last time?  
4. Am I getting stronger?  
5. Did I hit a PR?  
6. Which muscles am I neglecting?  
7. How consistent am I?  
8. What should I do next?  

And most importantly:

**Can I log my next set with almost no friction?**

---

## Current status

| Area | Status |
|------|--------|
| Workout dashboard | Live in app |
| Active set logging | Working |
| Rest timer | Working |
| Session summary + history | Working |
| Progress / PRs / muscle charts | Working (demo training data) |
| Exercise library + routines | Working |
| Body + insights | Working (structured for future AI/backend) |
| Real cloud sync / live AI coach | Next phase |

---

## One-line pitch for the client

**PHASEREV Workouts is now a premium training operating system: plan the session, log it like an athlete, and see clear progression — without turning the product into a generic fitness dashboard.**
