# Analytics Dashboard

Production-ready analytics dashboard built with Next.js 16, TypeScript, Tailwind CSS, and Recharts.

## Features

- **Dashboard** — KPI cards with trend indicators, revenue/sales/traffic/growth charts
- **Analytics** — Detailed interactive charts (line, bar, pie, area)
- **Users** — Sortable data table with search and pagination
- **Settings** — Theme toggle, profile, notifications
- **Dark mode** — System preference detection + manual toggle
- **Responsive** — Collapsible sidebar, mobile-first layout

## Tech Stack

Next.js 16 (App Router) · TypeScript (strict) · Tailwind CSS v4 · Recharts · Lucide React · next-themes

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run lint` | Run ESLint |
| `npm test` | Run tests |

## API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard` | KPIs + chart data |
| GET | `/api/analytics` | Chart data |
| GET | `/api/users?page=1&pageSize=10` | Paginated users |

## License

MIT
