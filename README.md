# Doctor Tracker — Web

Next.js 14 (App Router) client for the Doctor Tracker portal.

## Setup

```bash
npm install
cp .env.example .env.local   # NEXT_PUBLIC_API_URL (default http://localhost:5000/api)
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
```

## Pages

| Route | Description |
|---|---|
| `/login`, `/register` | Split-screen auth with one-click demo credentials |
| `/dashboard` | KPI tiles + Recharts analytics (area, bars, donuts) with table-view twins |
| `/doctors` | Directory with debounced search, specialization/hospital/date filters, sort, pagination, add/edit modal, confirm-delete |
| `/doctors/[id]` | Doctor profile + per-doctor patient management |
| `/patients` | All patients with search, condition/gender/doctor/date filters |
| `/patients/[id]` | Patient record with edit and delete |
| `/not-found`, `error.js` | Branded 404 and route-level error boundary |

## Architecture notes

- **Data fetching:** `hooks/useResource.js` — axios GETs with AbortController (no out-of-order
  resolves), a module-level stale-while-revalidate cache for instant revisits, and prefix
  invalidation after mutations. `hooks/usePaginatedList.js` layers debounced filters + pagination
  on top, shared by all three list views.
- **Auth:** token in `localStorage`, mirrored into Zustand. The store hydrates after first client
  render (no SSR mismatch); `AuthBoundary` gates routes and `app/error.js` catches render faults.
  The axios interceptor attaches the token and clears it on 401.
- **Roles:** `selectIsAdmin` drives the UI — write affordances render only for admins, so read-only
  users never see actions the API would reject.
- **Design system:** Tailwind tokens in `tailwind.config.js` (ink/accent/chart roles, validated
  categorical palette); shared primitives in `components/ui/*`; Recharts is `next/dynamic`-split so
  the chart bundle loads only on the dashboard.

## Deployment (Vercel free tier)

1. On [Vercel](https://vercel.com): **Add New → Project** → import this repository — Next.js is auto-detected.
2. Add the env var `NEXT_PUBLIC_API_URL` = your Render API URL with `/api` (e.g. `https://doctor-tracker-api.onrender.com/api`).
3. Deploy. Then set the backend's `CORS_ORIGIN` on Render to this Vercel URL so browser requests are accepted.
