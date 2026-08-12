# CI Optimization Frontend

React + Vite + TypeScript dashboard for the CI Build-Time Optimization
platform. This is the frontend module only — dependency analysis, ML
prioritization, caching, and test execution live in the backend
(FastAPI/PostgreSQL/Redis), owned by the backend team. This app
consumes their REST API and presents the data; it contains no CI, ML,
dependency, or cache logic of its own.

## Stack

React 18, Vite, TypeScript, Tailwind CSS, React Router, TanStack
Query, Axios, Recharts, Lucide icons.

## Getting started

```bash
npm install
cp .env.example .env
npm run dev
```

The app runs against mock data by default (`VITE_USE_MOCK_DATA=true`
in `.env.example`), so it's fully usable before the backend exists.
Set `VITE_USE_MOCK_DATA=false` and point `VITE_API_BASE_URL` at a
running backend to switch to live data — no other code changes
needed, since every API module in `src/api/*` branches on that flag.

## Structure

```
src/
├── api/          one module per backend domain (axios + mock fallback)
├── mocks/        mock JSON data matching the documented API contracts
├── types/        TypeScript types mirroring the API contract
├── hooks/        TanStack Query hooks wrapping the API layer
├── components/
│   ├── ui/       reusable primitives (Button, Card, DataTable, ChartCard, ...)
│   └── navigation/
├── layouts/      app shell (sidebar + topbar + content)
├── router/       route table
├── pages/        one folder per feature module
└── utils/        formatting and class-name helpers
```

## Pages

Dashboard, CI Runs, CI Run Details, Test Selection, Dependency Graph,
Cache Analytics, ML Analytics, Experiment Comparison, Resource
Analytics, Settings — see
`CI_Test_Optimization_Frontend_Backend_Division.md` at the repo root
for the full spec each page implements.

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — type-check and build for production
- `npm run preview` — preview the production build
