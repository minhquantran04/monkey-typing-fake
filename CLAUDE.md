# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Typing Speed Game** — A full-stack web application where users can test their typing speed and accuracy. Built with Next.js 16, React 19, and Supabase for authentication and data persistence.

## Tech Stack

- **Framework**: Next.js 16.2.12 (App Router)
- **UI Library**: React 19.2.4
- **Backend/Auth**: Supabase (with SSR support via @supabase/ssr)
- **Styling**: Tailwind CSS 4.3.3 with @tailwindcss/postcss
- **Linting**: ESLint 9 with Next.js config
- **Package Manager**: npm

**IMPORTANT**: This is Next.js 16 with breaking changes from earlier versions. Always check `node_modules/next/dist/docs/` for current API documentation before implementing features.

## Project Structure

```
src/
├── app/                          # Next.js App Router pages
│   ├── page.js                   # Home/main page (server component)
│   ├── layout.js                 # Root layout with metadata
│   ├── login/page.js             # Login page
│   ├── signup/page.js            # Signup page
│   ├── history/page.js           # User score history
│   ├── admin/page.js             # Admin dashboard
│   └── globals.css               # Global styles with Tailwind
├── components/
│   ├── pages/                    # Page-level components (client)
│   │   ├── Home.jsx              # Main UI orchestrator
│   │   ├── History.jsx
│   │   └── Admin.jsx
│   ├── auth/                     # Auth-related components
│   │   ├── LoginForm.jsx
│   │   └── SignupForm.jsx
│   └── game/
│       └── TypingGame.jsx        # Core game component (client)
├── configs/
│   └── supabase.js               # Supabase client setup (server + browser)
├── routes/                       # Server actions and API-like functions
│   ├── auth.js                   # Auth server actions (login, signup, signOut)
│   ├── game.js                   # Game logic server actions
│   └── admin.js                  # Admin functions
└── utils/
    └── scoring.js                # WPM/accuracy calculation utilities
```

## Architecture Patterns

### Server Components vs Client Components
- **Server Components** (default in app/): Layout, page content, data fetching
  - Use server actions from `src/routes/*.js` for mutations
  - Can directly call Supabase server client via `createSupabaseServerClient()`
- **Client Components** (`"use client"`): Interactive elements (forms, game input)
  - Use browser Supabase client from config
  - Call server actions via form actions or direct function calls

### Supabase Integration
- **Server Client**: `createSupabaseServerClient()` — for Server Components, Server Actions
  - Handles cookies automatically for session persistence
  - Used in page.js for data fetching
- **Browser Client**: `supabase` export — for Client Components
  - Available in `src/configs/supabase.js`
  - Used in interactive components

### Server Actions
Server actions are in `src/routes/*.js` (marked with `'use server'`):
- `auth.js`: `login()`, `signup()`, `signOut()` — form data submission
- `game.js`: `submitScore()`, `getRandomSampleText()` — gameplay operations
- `admin.js`: `getProfile()` — user/role checks

These redirect on success/error, so no separate response handling needed.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start dev server on http://localhost:3000 (auto-reload) |
| `npm run build` | Build for production |
| `npm start` | Run production build |
| `npm run lint` | Run ESLint (checks for errors only; use eslint-config-next) |

**Note**: No test suite configured. Tests would be added via a test runner (e.g., Jest, Vitest).

## Environment Setup

Create `.env.local` with:
```
NEXT_PUBLIC_SUPABASE_URL=<your-supabase-url>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-supabase-anon-key>
```

These variables are used in `src/configs/supabase.js`. The `NEXT_PUBLIC_` prefix makes them available in the browser.

## Key Implementation Details

### Styling
- Tailwind v4 with @tailwindcss/postcss plugin
- Dark mode support via `dark:` prefix (respects prefers-color-scheme)
- Custom fonts (Geist Sans, Geist Mono) loaded from next/font/google
- Global CSS resets in `globals.css`

### Game Flow (TypingGame.jsx)
1. User clicks "Start" → loads random sample text via `getRandomSampleText()`
2. Timer counts down from 60s; user types in textarea
3. On timer end: `finishRound()` calculates WPM and accuracy, calls `submitScore()`
4. Results displayed; user can reset or start a new round

### Path Aliases
`@/*` points to project root, so `@/src/components/...` resolves to `src/components/...`.

## Common Patterns

- **Form submission**: Pass server action to `<form action={serverAction}>`; redirect on error
- **Data fetching in pages**: Use `await supabase.from('table').select()`; pass initial data as props to client components
- **Error handling**: Graceful fallbacks in UI; errors logged via console or displayed to user
- **State management**: React hooks (useState, useRef) for local component state; no external state library

## Notes for Contributors

- Server components can't render client-only hooks → split into separate client component if needed
- The `eslint-disable-next-line` comments in TypingGame.jsx are intentional (dependency array omission for timer refs)
- Supabase cookie handling: server actions catch errors silently if cookies can't be set (see comment in supabase.js)
- Tailwind v4 is newer; check warnings during build — PostCSS config must include @tailwindcss/postcss plugin
