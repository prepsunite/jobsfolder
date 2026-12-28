# PrepUnite Frontend

React 19 + TypeScript + Vite frontend for PrepUnite (Jobsfolder).

## Scripts

- `npm run dev` — Start the Vite development server with HMR
- `npm run build` — Run TypeScript project build (`tsc -b`) and bundle with Vite (`vite build`)
- `npm run lint` — Run Oxlint across the frontend codebase
- `npm run preview` — Preview the production build locally

## Environment

Create `frontend/.env` with the required public client keys:

- `VITE_SUPABASE_URL` — Supabase project URL
- `VITE_SUPABASE_ANON_KEY` — Supabase anonymous/public key
- `VITE_RAZORPAY_KEY_ID` — Razorpay public Key ID for checkout

## Core Stack

- **Routing & State**: React Router v7, TanStack Query v5
- **Auth & Data**: `@supabase/supabase-js`
- **Styling & UI**: Tailwind CSS, Framer Motion, Lucide React
- **Editors & Content**: TipTap, Monaco Editor, React Markdown

## Source Structure (`src/`)

- `assets/` — Static images and media assets
- `components/` — Reusable UI components and modals
- `constants/` — Centralized configuration and static data
- `contexts/` — React context providers (`AuthContext`, `ThemeContext`)
- `features/` — Domain-specific feature modules
- `hooks/` — Custom React hooks
- `layouts/` — Page shell, navigation, and footer layouts
- `lib/` — Shared client instances and library helpers
- `pages/` — Route-level pages and admin views
- `services/` — Supabase data services and API callers
- `types/` — Shared TypeScript types and interfaces
- `utils/` — Parsing, formatting, and utility helpers

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
