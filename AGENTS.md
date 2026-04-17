# Vistron Admin

A modern admin dashboard built on Vite + React + TypeScript with Tailwind CSS.

## Commands
- `npm run dev` - Start dev server
- `npm run build` - Typecheck (`tsc -b`) then build
- `npm run lint` - ESLint
- `npm run format` - Prettier with import sorting
- `npm run test` / `npm run test:watch` - Vitest

## Build Order
Always run `tsc -b` before `npm run build` (not just `vite build`)

## Path Alias
`@` maps to `./src` (defined in vite.config.ts and tsconfig.app.json)

## Routing
Uses vanilla browser history API (pushState), NOT @tanstack/react-router.
- Navigation via `window.history.pushState()`
- Sidebar buttons trigger navigation events

## Tailwind v4
Uses `@import "tailwindcss"` syntax in `src/styles/index.css` (not `@tailwind` directives)

## Prettier
Enforces custom import order via `@trivago/prettier-plugin-sort-imports`:
```
react → @radix-ui/* → @tanstack/* → <THIRD_PARTY> → @/components/* → relative
```

## Testing
- Vitest with jsdom environment
- Setup file: `src/steupTests.ts` (note: typo in filename, must match exactly)
- Test files: `src/**/*.{test,spec}.{ts,tsx}`

## Env Setup
Copy `.env.example` to `.env` before running dev server

---

## Architecture

```
src/
  main.tsx              # Entry point
  App.tsx                # Root component with client-side routing
  utils.ts               # Utility functions (cn, format helpers)
  styles/
    index.css           # Tailwind v4 + theme CSS variables
  components/
    ui/                 # Reusable primitives
      button.tsx
      card.tsx
      input.tsx
      badge.tsx
      avatar.tsx
    layout/             # Layout components
      shell.tsx          # AppShell, Sidebar, Header
  pages/                # Page components
    home.tsx
    dashboard.tsx
    directory.tsx
    calendar.tsx
    products.tsx
    settings.tsx
    invoice.tsx
    sign-in.tsx
  data/                 # Mock data
    users.ts
  locales/              # JSON translation files
    en.json
```

---

## Theme System

CSS variables in `src/styles/index.css`:
- `--bg`, `--bg-subtle`, `--bg-inset`
- `--text`, `--text-muted`, `--text-subtle`
- `--border`, `--border-subtle`
- `--primary`, `--primary-hover`, `--primary-foreground`
- `--secondary`, `--secondary-hover`, `--secondary-foreground`
- `--destructive`, `--success`, `--warning`

Themes: `dark` (default), `light`, `blue`, `green`, `purple`
Toggle via header button, persists to localStorage.

## Dependencies (Installed)

Core: react, react-dom, typescript, vite, @vitejs/plugin-react
Styling: tailwindcss v4, @tailwindcss/vite, clsx, tailwind-merge, lucide-react
Data: @tanstack/react-query, @tanstack/react-table, axios
Charts/Calendar: recharts, react-day-picker
State: zustand
Testing: vitest, @testing-library/react, jsdom, msw

## Key Patterns

- Theme persists to localStorage via `localStorage.setItem('theme', theme)`
- Navigation updates history: `window.history.pushState({}, '', path)`
- Sidebar collapse state is local to component
- Charts use Recharts with AreaChart, BarChart
- Calendar uses react-day-picker with DayPicker component