# Skill Forge — Frontend

React + Vite single-page app for Skill Forge, a platform where students buy
and learn from courses, teachers create and sell their own courses, and a
superadmin oversees the whole platform.

Live: https://skillforgewrt.netlify.app

## Tech stack

- **React 19** + **Vite 7**
- **Routing**: React Router 7, with every route lazy-loaded
  (`React.lazy`/`Suspense`)
- **State**: Redux Toolkit + React Redux
- **Styling**: Tailwind CSS v4 (configured via a CSS `@theme` block, no
  `tailwind.config.js`)QA
- **Payments**: Stripe Checkout (redirect) for course/subscription
  purchases, `@stripe/connect-js` + `@stripe/react-connect-js` (embedded
  components) for teacher payout onboarding
- **Media uploads**: Supabase Storage (admin course editor's
  images/videos)

## Roles & routes

- **Public**: `/`, `/courses`, `/courses/:category`, `/pricing`, `/about`,
  `/privacy`, `/terms`, `/refund-policy`, `/login`, `/signup`
- **student** (`/student`, `PrivateRoute`): dashboard — modules, video/PDF/
  lab viewers, quizzes, grades, notes, discussion forums, final project
- **teacher** (`/teacher`, `TeacherRoute`): their own course's content
  editor, final-project submissions/grading, earnings, Stripe Connect
  payouts
- **superadmin** (`/admin`, `AdminRoute`): platform dashboard (stats +
  site traffic), view-only course list with takedown/restore/delete,
  platform-wide earnings, user activity, course stats, "meet the team"
  (developer profiles shown on the homepage/About page)

## Project structure

```
Frontend/
├── public/            # robots.txt, sitemap.xml, _redirects (Netlify SPA fallback)
├── src/
│   ├── pages/          # One file per route
│   ├── components/
│   │   ├── admin/       # Superadmin dashboard panels
│   │   ├── teacher/      # Teacher dashboard panels
│   │   ├── student/      # Student dashboard panels
│   │   ├── course/       # Shared course-display pieces
│   │   ├── payment/      # Checkout-related components
│   │   ├── Seo.jsx       # Per-page title/meta/canonical/OG/JSON-LD
│   │   └── *Route.jsx    # Role-gated route guards
│   ├── redux/           # Store + slices
│   ├── config/site.js   # Central SEO metadata (SITE_URL, etc.)
│   └── api.js           # Axios instance, attaches the auth token
├── netlify.toml         # Cache headers
└── vite.config.js
```

## Getting started

```bash
cd Frontend
npm install
cp .env.example .env   # fill in the values below
npm run dev
```

## Environment variables

| Variable | Purpose |
| --- | --- |
| `VITE_API_URL` | Backend API base URL |
| `VITE_SITE_URL` | **Must match the real deployed domain** — every canonical link, Open Graph tag, and JSON-LD block derives from it |
| `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` | Supabase Storage, admin media uploads only |
| `VITE_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key — mounts the embedded Connect onboarding component for teacher payouts |

See `.env.example` for the full annotated list.

## Scripts

| Command | Does |
| --- | --- |
| `npm run dev` | Vite dev server with HMR |
| `npm run build` | Production build to `dist/` |
| `npm run lint` | ESLint over the whole project |
| `npm run preview` | Serves the production build locally |

## SEO & performance notes

- Every page sets its own title/description/canonical/OG/Twitter tags via
  `<Seo />`; private, logged-in pages (dashboards, checkout) pass
  `noIndex`.
- `public/_redirects` is required for Netlify — without it, a direct visit
  or refresh on any route other than `/` 404s, since this is pure
  client-side routing.
- `netlify.toml` sets a one-year immutable cache on hashed build assets
  and `must-revalidate` on `index.html`.
- `vite.config.js` splits React/Router and Redux into their own vendor
  chunks so a deploy that only changes app code doesn't bust the cache for
  libraries that didn't.
- **Known ceiling**: this is a client-only SPA with no SSR/prerendering.
  Google's crawler executes JavaScript and sees each page's real SEO tags,
  but a crawler/bot that doesn't (most non-Google link-preview tools) only
  ever sees `index.html`'s static defaults. Closing that gap fully would
  mean adding SSR or static prerendering.

## Deployment

Deployed on Netlify (`netlify.toml` + `public/_redirects`). Set every
environment variable above in the Netlify site's build settings — none of
them are committed.
