# Marketplace Admin Dashboard — Republic of Congo

Console d'administration de la marketplace C2C (Congo). Interface en français,
support clair/sombre, palette de marque et verrerie givrée.

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript** strict
- **Tailwind CSS v4** with CSS variable tokens
- **shadcn/ui** (`base-nova` style) on top of **`@base-ui/react`**
- **Recharts** for charts, **TanStack Table** for tables
- **next-themes** for light/dark
- **react-hook-form** + **zod** for forms
- **@dnd-kit** for the banner reorder DnD
- **date-fns** with French locale
- **pnpm** as the package manager (pinned via `packageManager` in `package.json`)

> Backend is **mocked** for now (deterministic seed). Wiring to Supabase
> (`@supabase/ssr`) is queued for the next pass — `lib/mock/queries.ts` is the
> async layer to swap.

## Getting started

Prerequisites: Node ≥ 20, `corepack enable` (ships with Node) so pnpm is available.

```bash
pnpm install
pnpm dev
# → http://localhost:3000
```

Useful scripts:

```bash
pnpm dev      # Next.js dev server (Turbopack)
pnpm build    # Production build
pnpm start    # Production server
pnpm lint     # ESLint (next config)
```

## Project layout

```
src/
  app/
    (auth)/                 # /login, /forgot-password — centered frosted card shell
    (app)/                  # authenticated shell (sidebar + topbar)
      dashboard/            # KPIs, charts, lists
      users/                # list + [id] (tabs: profil/annonces/services/signalements/historique)
      listings/             # /listings (articles), /listings/services, [id]
      categories/           # 5 root categories + sub-categories CRUD
      banners/              # list (grid+table), /new, /[id], /order (DnD)
      reports/              # tabs: annonces / utilisateurs / services
      analytics/            # deeper analytics
      settings/             # profile, admins, general, notifications, audit-log
  components/
    ui/                     # shadcn primitives (base-ui based)
    common/                 # FrostedCard, DataTable, StatusPill, EmptyState,
                            # ConfirmDialog, AvatarInitials, GradientBackground,
                            # ClientOnly
    dashboard/              # KpiCard, charts, SectionCard, list cards
    banners/                # BannerCard, BannerForm, DevicePreview, BannerTable
    layout/                 # Sidebar, Topbar, PageHeader
  lib/
    formatters/
      currency.ts           # formatXAF(25000) -> "25 000 FCFA"
      date.ts               # French date helpers (date-fns + fr locale)
    mock/
      seed.ts               # deterministic fixtures (Brazzaville cities, FR names, etc.)
      queries.ts            # async query layer (mirrors future Supabase API)
    constants.ts            # nav config + status/category French labels
  types/
    index.ts                # domain types (User, Listing, Banner, Report, …)
    tanstack-table.d.ts     # ColumnMeta augmentation (align, cellClassName)
```

## Design system

- **Brand colors** (mode-stable): primary `#007FFF`, secondary `#CE1021`,
  success `#2E7D32`, warning `#F7D618`.
- **Mode-variant neutrals** wired as CSS variables in `app/globals.css`
  (`--surface`, `--on-surface`, `--outline`, etc.) and re-exposed as Tailwind
  utilities (`bg-surface`, `text-on-surface-variant`, `border-outline-variant`).
- **Frosted glass** via `backdrop-blur-xl + bg-surface/70 + border-outline-variant/60`.
  Two soft radial gradients (`primary/10`, `secondary/10`) sit behind the app
  in `<GradientBackground />` so the frost has something to blur.
- **Density**: `text-sm` body / `text-xs` meta, 8 px / 6 px radii, `h-8` rows
  in tables, tabular-nums on numeric columns.

## Currency & dates

- All currency through `formatXAF(value)` → `25 000 FCFA` (non-breaking space
  thousands separator, "FCFA" suffix).
- All dates through `formatDateFR` / `formatDateTimeFR` / `formatRelativeFR`
  using `date-fns/locale/fr`.

## Adding a new admin (mock)

Edit the seed in `src/lib/mock/seed.ts` (`ADMIN_USERS`). When wired to Supabase,
this becomes an invitation flow from `/settings/admins` (Supabase magic link
+ row in `admin_users` with a role).

## Acceptance status (vs. spec)

- [x] App boots with `pnpm dev` after `pnpm install`
- [x] All page categories reachable with seeded data
- [x] Dark + light modes wired via `next-themes`, gradient + frosted visible
- [x] Compact dashboard (KPIs + charts + lists)
- [x] Banner create page has live mobile preview
- [x] Banner reorder works with drag-and-drop (mock persistence)
- [x] All currency in FCFA, all dates in French
- [x] Pages 100% in French
- [ ] Login backed by Supabase (currently UI only — mock auth)
- [ ] Real RBAC (`can(user, action)`) — types defined in `src/types/index.ts`,
      enforcement queued for Supabase wiring
- [ ] Migrations + seed SQL in `supabase/migrations/` — types are the contract
      and `lib/mock/queries.ts` mirrors the future Supabase shape

## Deployment

Standard Next.js deployment (Vercel, self-host, container, …). Set
`NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_ANON_KEY` once Supabase is
wired (see `.env.example`).
