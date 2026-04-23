# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start dev server
npm run build      # Type-check (tsc -b) then Vite build
npm run lint       # ESLint
npm run preview    # Preview production build
```

There are no tests. Type-checking is the primary correctness gate — always run `npm run build` before declaring work complete.

## Architecture

### Frontend-only, fully mocked

All data lives in `src/mock/` as in-memory arrays (`workers`, `bookings`, `reviews`, etc.). There is no backend. RTK Query endpoints in `src/services/api.ts` use `fakeBaseQuery()` with 500ms artificial delays to simulate a real API. Mutations mutate the in-memory arrays directly (e.g., `bookings.push(newBooking)`), so mock state resets on page refresh.

### State management

Four Redux slices in `src/features/`:

| Slice | Responsibility |
|-------|---------------|
| `auth/authSlice` | `user`, `token`, `role` (`customer`\|`worker`\|`admin`), `isAuthenticated` |
| `booking/bookingSlice` | Multi-step wizard state: `step` (1–4), `workerId`, `formData`, `confirmedBookingId` |
| `ui/uiSlice` | `sidebarOpen`, `activeModal`, `theme`, `toasts[]` |
| `favorites/favoritesSlice` | `favoriteIds: string[]` — persisted to `localStorage` via redux-persist |

`RootState` and `AppDispatch` are exported from `src/app/store.ts`.

### Routing and roles

Routes are defined in `src/App.tsx`. The `ProtectedRoute` wrapper checks `isAuthenticated` and `role`. Dashboard routes are role-gated:

- `/dashboard` → `customer`
- `/worker-dashboard` → `worker`
- `/admin` → `admin`

Login/register pages suppress the `<Navbar>` (hardcoded in `NO_NAVBAR_ROUTES`).

Demo login credentials (all use password `password123`):
- `customer@test.com` → customer role → `/dashboard`
- `worker@test.com` → worker role → `/worker-dashboard`
- `admin@test.com` → admin role → `/admin`

### Styling — Tailwind v4 CSS-first

There is **no `tailwind.config.js`**. All design tokens are defined in `src/index.css` inside the `@theme {}` block and referenced as Tailwind utilities (e.g., `bg-primary`, `text-accent`, `font-heading`). The Tailwind plugin is wired via `@tailwindcss/vite` in `vite.config.ts`, not PostCSS.

Key tokens: `primary` (#0D7377), `accent` (#D4A017), `bg` (#FAFAF8), `dark` (#0A1628), `font-heading` (Tajawal), `font-body` (Cairo).

The `skeleton` CSS class (in `index.css`) provides the pulse animation — use it with a `<Skeleton>` component, not Tailwind's `animate-pulse`.

### React 19 patterns in use

- `useOptimistic` — favorites toggle (`ServicesPage`, `UserDashboard`) and worker request accept/reject (`WorkerDashboard`)
- `useActionState` + `<form action={fn}>` — login form (`LoginPage`), profile settings save (`UserDashboard`)
- `useFormStatus` — submit button loading state inside form components
- `React.cache()` (imported as `{ cache }` from `react`) — used on mock data getter functions in `src/mock/`

### TypeScript constraint

`tsconfig.app.json` enables `verbatimModuleSyntax`. All type-only imports **must** use `import type`:

```ts
// correct
import type { RootState } from '../app/store'
import { useDispatch } from 'react-redux'

// wrong — build will fail
import { RootState } from '../app/store'
```

Also enforced: `noUnusedLocals`, `noUnusedParameters`. Remove unused imports before building.

### Toast notifications

Dispatching `addToast({ type, message })` from `src/features/ui/uiSlice` renders a toast via the global `<ToastContainer>` mounted at the root. Toasts auto-dismiss after 4 seconds.

### redux-persist storage adapter

`redux-persist/lib/storage` is a CommonJS module that breaks Vite's ESM build (`storage.getItem is not a function`). The store uses an inline `localStorage` adapter instead — do not replace it with the npm package's default storage import.

### Lucide React icon availability

The installed version does not export `Facebook`, `Instagram`, or `Twitter`. Use `Globe`, `MessageCircle`, `Send` as substitutes for social icons.
