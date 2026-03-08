# Implementation Plan: English Learning App (Duolingo-like MVP)

> Generated: 2026-03-08
> Status: PENDING

## Overview
Build a Duolingo-style English learning web app with Next.js. MVP includes user auth, a linear lesson path, 3 question types, XP/streak tracking, and progress persistence. Styled with Tailwind + shadcn/ui, backed by PostgreSQL via Prisma, deployed on Vercel.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Database**: PostgreSQL + Prisma ORM
- **Auth**: NextAuth.js (credentials + Google OAuth)
- **Deployment**: Vercel

## Approach
Start with a monolithic Next.js app. Lesson content is seeded via Prisma. The app has a linear unit/lesson structure (no skill tree). Focus on core learning loop: select lesson → answer questions → earn XP → track progress.

## Implementation Steps

### Phase 1: Project Setup
- [ ] **Step 1: Initialize Next.js project**
  - Files: `package.json`, `tsconfig.json`, `next.config.ts`, `tailwind.config.ts`, `postcss.config.js`
  - Details: `npx create-next-app@latest` with TypeScript, Tailwind, App Router, src/ directory

- [ ] **Step 2: Set up shadcn/ui**
  - Files: `components.json`, `src/lib/utils.ts`, `src/components/ui/*`
  - Details: Install shadcn/ui, add Button, Card, Progress, Avatar, Dialog components

- [ ] **Step 3: Set up Prisma + database schema**
  - Files: `prisma/schema.prisma`, `.env`
  - Details: Define models: User, Unit, Lesson, Question, Option, UserProgress, UserLessonProgress
  - Schema:
    ```
    User: id, name, email, password, image, xp, streak, hearts, lastActiveDate
    Unit: id, title, description, order
    Lesson: id, unitId, title, order
    Question: id, lessonId, type(MULTIPLE_CHOICE|FILL_BLANK|TRANSLATE), prompt, correctAnswer, order
    Option: id, questionId, text, isCorrect
    UserProgress: id, userId, lessonId, completed, score, completedAt
    ```

- [ ] **Step 4: Set up NextAuth**
  - Files: `src/app/api/auth/[...nextauth]/route.ts`, `src/lib/auth.ts`
  - Details: Credentials provider + Google OAuth, Prisma adapter

### Phase 2: Core UI Layout
- [ ] **Step 5: Create app layout and navigation**
  - Files: `src/app/layout.tsx`, `src/app/page.tsx`, `src/components/sidebar.tsx`, `src/components/mobile-nav.tsx`
  - Details: Sidebar with nav (Learn, Leaderboard, Profile), mobile bottom nav, responsive layout
  - Depends on: Step 1, 2

- [ ] **Step 6: Auth pages**
  - Files: `src/app/(auth)/login/page.tsx`, `src/app/(auth)/register/page.tsx`
  - Details: Login/register forms with email+password, Google sign-in button
  - Depends on: Step 4

### Phase 3: Learning Path
- [ ] **Step 7: Learning path / home page**
  - Files: `src/app/(main)/learn/page.tsx`, `src/components/unit-card.tsx`, `src/components/lesson-button.tsx`
  - Details: Show units with lessons as circular buttons (like Duolingo). Completed = green, current = pulsing, locked = gray. Linear progression.
  - Depends on: Step 3, 5

- [ ] **Step 8: Lesson page with question engine**
  - Files: `src/app/(main)/lesson/[id]/page.tsx`, `src/components/question/multiple-choice.tsx`, `src/components/question/fill-blank.tsx`, `src/components/question/translate.tsx`, `src/components/question/progress-bar.tsx`
  - Details: Full-screen lesson view. Progress bar at top, question in center, check button at bottom. Green flash for correct, red shake for wrong. Hearts system (start with 5, lose 1 per wrong answer, 0 = lesson over).
  - Depends on: Step 3, 5

- [ ] **Step 9: Lesson completion screen**
  - Files: `src/components/lesson-complete.tsx`
  - Details: Show XP earned, accuracy %, streak update, continue button. Confetti animation.
  - Depends on: Step 8

### Phase 4: API Routes
- [ ] **Step 10: API routes for lessons and progress**
  - Files: `src/app/api/lessons/route.ts`, `src/app/api/lessons/[id]/route.ts`, `src/app/api/progress/route.ts`, `src/app/api/users/[id]/route.ts`
  - Details: GET units+lessons, GET lesson questions, POST lesson completion (update XP, streak, progress), GET user stats
  - Depends on: Step 3, 4

### Phase 5: Gamification & Profile
- [ ] **Step 11: User profile page**
  - Files: `src/app/(main)/profile/page.tsx`, `src/components/stats-card.tsx`, `src/components/streak-calendar.tsx`
  - Details: Show avatar, total XP, current streak, streak calendar (GitHub-style heatmap), lessons completed
  - Depends on: Step 10

- [ ] **Step 12: Simple leaderboard**
  - Files: `src/app/(main)/leaderboard/page.tsx`, `src/components/leaderboard-item.tsx`
  - Details: Top users ranked by XP. Current user highlighted.
  - Depends on: Step 10

### Phase 6: Seed Data & Polish
- [ ] **Step 13: Seed database with lesson content**
  - Files: `prisma/seed.ts`
  - Details: 3 units (Basics, Greetings, Food & Drink), 3-4 lessons each, 5-8 questions per lesson. Mix of question types.
  - Depends on: Step 3

- [ ] **Step 14: Sound effects and animations**
  - Files: `public/sounds/*`, `src/lib/sounds.ts`, `src/components/question/*` (update)
  - Details: Correct/wrong sound effects, XP count-up animation, heart break animation
  - Depends on: Step 8

- [ ] **Step 15: Responsive design pass & dark mode**
  - Files: Various component updates
  - Details: Ensure mobile-first responsive design, add dark mode toggle
  - Depends on: All previous steps

## Files to Create/Modify

| File | Action | Description |
|------|--------|-------------|
| `package.json` | Create | Project dependencies |
| `prisma/schema.prisma` | Create | Database models |
| `prisma/seed.ts` | Create | Lesson content seed data |
| `src/lib/auth.ts` | Create | NextAuth configuration |
| `src/lib/utils.ts` | Create | Utility functions |
| `src/lib/sounds.ts` | Create | Sound effect helpers |
| `src/app/layout.tsx` | Create | Root layout with providers |
| `src/app/page.tsx` | Create | Landing/redirect page |
| `src/app/(auth)/login/page.tsx` | Create | Login page |
| `src/app/(auth)/register/page.tsx` | Create | Register page |
| `src/app/(main)/learn/page.tsx` | Create | Learning path home |
| `src/app/(main)/lesson/[id]/page.tsx` | Create | Lesson/question view |
| `src/app/(main)/profile/page.tsx` | Create | User profile |
| `src/app/(main)/leaderboard/page.tsx` | Create | XP leaderboard |
| `src/app/api/auth/[...nextauth]/route.ts` | Create | Auth API |
| `src/app/api/lessons/route.ts` | Create | Lessons API |
| `src/app/api/progress/route.ts` | Create | Progress tracking API |
| `src/components/sidebar.tsx` | Create | Navigation sidebar |
| `src/components/unit-card.tsx` | Create | Unit display component |
| `src/components/lesson-button.tsx` | Create | Lesson circle button |
| `src/components/lesson-complete.tsx` | Create | Completion screen |
| `src/components/question/multiple-choice.tsx` | Create | MC question type |
| `src/components/question/fill-blank.tsx` | Create | Fill-in-blank type |
| `src/components/question/translate.tsx` | Create | Translation type |
| `src/components/question/progress-bar.tsx` | Create | Lesson progress bar |

## Testing Strategy
- **Manual testing**: Walk through full user flow (register → lesson → complete → check progress)
- **Prisma Studio**: Verify database state after operations
- **API testing**: Use browser dev tools / Postman for API routes
- **Future**: Add Playwright E2E tests for critical flows

## Risks & Mitigations
| Risk | Mitigation |
|------|------------|
| Database setup complexity | Use Vercel Postgres or local Docker for dev |
| Lesson content quality | Start with simple, well-structured seed data |
| Auth complexity | NextAuth handles most edge cases out of the box |
| Scope creep | Stick to 3 question types, linear progression only |

## Open Questions
- None — MVP scope is well-defined. Can iterate after v1.
