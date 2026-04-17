# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

# Project Setup and Installation

This repo is a modern Vite + React + TypeScript admin dashboard. The recommended setup includes Tailwind v4, TanStack router/query/table, Recharts, React Day Picker, Firebase auth support, theme + i18n layers, and test tooling with Vitest.

## 1. Bootstrap the Vite app

```bash
cd d:\viston-admin
npm create vite@latest . -- --template react-ts
```

## 2. Install core dependencies
```
npm install react react-dom @tanstack/react-query @tanstack/react-router @tanstack/react-table axios class-variance-authority clsx cmdk date-fns input-otp lucide-react react-day-picker react-hook-form react-top-loading-bar recharts sonner tailwind-merge tailwindcss @tailwindcss/vite zod zustand
```

## 3. Install dev dependencies
```
npm install -D typescript vite @vitejs/plugin-react-swc @types/react @types/react-dom @types/node eslint @eslint/js eslint-plugin-react-hooks eslint-plugin-react-refresh globals prettier prettier-plugin-tailwindcss @trivago/prettier-plugin-sort-imports knip vitest @testing-library/react @testing-library/user-event @testing-library/jest-dom jsdom msw
```

## 4. Update package.json scripts
```
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "lint": "eslint .",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "knip": "knip",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:coverage": "vitest run --coverage"
  }
}
```

## 5. Vite configuration
### Create vitest.config.ts:
```
// filepath: d:\shadcn-admin\vitest.config.ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react-swc";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/setupTests.ts",
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
    coverage: {
      reporter: ["text", "lcov", "text"],
      exclude: ["node_modules/", "src/setupTests.ts"],
    },
  },
});
```

## 6. Add test setup
### Create src/setupTests.ts:
```
// filepath: d:\shadcn-admin\src/setupTests.ts
import "@testing-library/jest-dom";
```

### Create a starter test:
```
// filepath: d:\shadcn-admin\src/__tests__/example.test.ts
import { describe, it, expect } from "vitest";

describe("vitest setup", () => {
    it("runs a basic assertion", () => {
        expect(1 + 1).toBe(2);
    });
});
```

## 7. Tailwind v4 setup
### Create or update index.css:
```
/* filepath: d:\shadcn-admin\src\styles\index.css */
@import "tailwindcss";

:root {
  color-scheme: dark;
  font-family: Inter, ui-sans-serif, system-ui, sans-serif;
}

body {
  margin: 0;
  min-height: 100vh;
  background: var(--bg);
  color: var(--text);
}
```

### Then import it to main.tsx.
```
// Styles
import './styles/index.css'
```

### Check for these core folders and fies
```
main.tsx
src/App.tsx
src/pages/*
src/components/ui/*
src/components/layout/*
src/components/dashboard/*
utils.ts
src/context/ThemeContext.tsx
src/context/LocaleContext.tsx
src/services/auth/firebaseAuth.ts
src/services/auth/customAuth.ts
src/locales/en.json, de.json, it.json, hi.json, es.json, ru.json
```
## 9. Theme + color scheme support
### Plan a theme system with:

*. semantic CSS variables:
```
--bg, --surface, --text, --muted, --primary, --secondary, --border
```
*. theme definitions for each scheme
*. a theme provider and localStorage persistence
*. a simple UI toggle in header/sidebar


## 10. Internationalization support
### Use JSON locale files:
```
src/locales/en.json
src/locales/de.json
src/locales/it.json
src/locales/hi.json
src/locales/es.json
src/locales/ru.json
Add a locale provider with t(key) and a language switcher component.
```

## 11. Firebase auth support (Optional / auth dependencies: We are prceeding with custom auth)
### Install firebase and create:
```
npm install @clerk/clerk-react firebase 
```

```
src/lib/firebase.ts — initialize Firebase app
src/services/auth/firebaseAuth.ts — email/password sign-in, sign-up, sign-out, reset
src/context/AuthContext.tsx — auth state and provider
protected route behavior for dashboard pages
```

## 12. Recommended page layout
### Implement these route groups:
```
Dashboard
AI page
Calendar
Directory
Pricing
Empty state
Timeline
Terms & Conditions
Invoice
Auth pages
404 page
UI showcase pages
Forms pages
Tables pages
Charts / maps / icons
```

## 13. Missing project setup items
### If not already present, add:
```
tsconfig.json
utils.ts with cn() helper
button.tsx
card.tsx
input.tsx
src/context/LocaleContext.tsx
src/context/ThemeContext.tsx
src/routes/appRoutes.ts
src/data/mock/*
```

## 13.1. Prettier intiegration and implementation setup
### Create the files at the repo root and install Prettier plus the plugins.

*. Add .prettierrc with your config
*. Add .prettierignore to limit formatting to the project files
*. Install dependencies:
```
npm install -D prettier @trivago/prettier-plugin-sort-imports prettier-plugin-tailwindcss
```

*. Add scripts in package.json if not already present:
format
format:check
Then run:
```
npm run format
npm run format:check
```
That’s it — Prettier will use .prettierrc for formatting rules and .prettierignore to skip files.

## 14. Run the app
```
npm install
npm run dev
npm run test:watch
npx tsc -b
npm run build
```

## 15. Verification
### After setup, verify:

*. Vite dev server starts
*. Tailwind styles compile
*. tests run with npm run test
*. theme toggle works
*. locale switcher loads translations
*. auth pages render correctly