# Home Maintenance Platform — منصة الصيانة المنزلية

A full-featured, Arabic-first home services marketplace built with React 19, TypeScript, and Redux Toolkit. Connects Egyptian homeowners with verified local tradespeople across 10 service categories and 26 cities.

---

## The Problem It Solves

Finding reliable home maintenance workers in Egypt is a frustrating, opaque process:

- **No trust signals** — customers hire strangers based on word-of-mouth with no verified reviews or credentials
- **No price transparency** — rates are negotiated verbally and vary wildly for identical jobs
- **No accountability** — if a worker no-shows or does poor work, there is no recourse
- **Workers have no reach** — skilled tradespeople rely entirely on referrals and cannot market themselves
- **Scheduling chaos** — bookings are made over phone calls with no written confirmation or reminders

This platform addresses all of these by providing a structured, role-based marketplace where customers can browse, compare, and book verified workers, and workers can manage their schedule, track earnings, and build a verified reputation.

---

## Features

### For Customers
- Browse workers by service category (plumbing, electrical, painting, AC, carpentry, cleaning, moving, flooring, gas, pest control)
- Filter by city, rating, and price range
- View detailed worker profiles with ratings, reviews, and completed job count
- Save favourite workers (persisted to localStorage)
- Multi-step booking wizard — select worker → pick date/time → confirm details → booking confirmed
- Customer dashboard: view booking history, statuses, and leave reviews

### For Workers
- Worker dashboard with earnings chart (Recharts) and stats overview
- Manage incoming booking requests — accept or reject with optimistic UI updates
- View personal reviews and profile ratings

### For Admins
- Admin panel with platform-wide stats: total bookings, revenue, user counts
- Manage workers and customers
- View all bookings across the platform

### Platform-wide
- Role-based authentication (customer / worker / admin) with protected routes
- RTL layout with Arabic content (Tajawal + Cairo fonts)
- Animated hero section with live count-up stats
- Toast notification system (auto-dismiss at 4 s)
- Skeleton loading states for all data-fetching views
- Framer Motion page and element transitions
- Form validation via React Hook Form + Zod
- Fully responsive — mobile to desktop

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 |
| Language | TypeScript 6 (`verbatimModuleSyntax`) |
| Build | Vite 8 |
| State | Redux Toolkit 2 + RTK Query (`fakeBaseQuery`) |
| Persistence | redux-persist → localStorage (custom adapter) |
| Routing | React Router v7 |
| Styling | Tailwind CSS v4 (CSS-first, `@theme {}` tokens, no config file) |
| Animation | Framer Motion 12 |
| Charts | Recharts 3 |
| Forms | React Hook Form 7 + Zod 4 |
| Icons | Lucide React |

React 19 patterns in use: `useOptimistic`, `useActionState`, `useFormStatus`, `React.cache()`.

---

## Getting Started

```bash
npm install
npm run dev        # Start dev server at localhost:5173
npm run build      # Type-check + production build
npm run lint       # ESLint
npm run preview    # Preview production build
```

### Demo Credentials

All accounts use password `password123`.

| Email | Role | Redirects to |
|---|---|---|
| `customer@test.com` | Customer | `/dashboard` |
| `worker@test.com` | Worker | `/worker-dashboard` |
| `admin@test.com` | Admin | `/admin` |

---

## Architecture Notes

- **No backend.** All data lives in `src/mock/` as in-memory arrays. RTK Query endpoints use `fakeBaseQuery()` with a 500 ms artificial delay. State resets on page refresh.
- **No `tailwind.config.js`.** Design tokens (`primary`, `accent`, `bg`, `dark`, `font-heading`, `font-body`) are defined in `src/index.css` inside `@theme {}` and consumed as Tailwind utilities.
- **Custom localStorage adapter** — `redux-persist/lib/storage` breaks Vite's ESM build; the store uses an inline adapter instead.
- **`verbatimModuleSyntax`** — all type-only imports must use `import type { ... }`.
- **`noUnusedLocals` / `noUnusedParameters`** — remove unused imports before building or the type-check step will fail.

---

## Project Structure

```
src/
├── app/            # Redux store
├── components/     # Shared UI (Button, Badge, Skeleton, Toast, StarRating, Navbar, Footer)
├── features/       # Slices + feature pages (auth, booking, dashboard, workers)
├── mock/           # In-memory data (workers, bookings, reviews, categories, cities, earnings)
├── pages/          # Route-level pages (Home, Services, Admin, NotFound)
├── services/       # RTK Query API definitions
└── hooks/          # useCountUp, useIntersectionObserver
```
