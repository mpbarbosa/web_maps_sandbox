# Copilot Instructions

## Build, test, and lint commands

- `npm run dev` starts the Vite development server.
- `npm run build` runs TypeScript type-checking and produces the production build.
- `npm run preview` serves the built site locally.
- `npm run lint` runs ESLint with the flat config in `eslint.config.js`.
- `npm run test` runs the full Vitest suite once.
- `npm run test:watch` runs Vitest in watch mode.
- `npm run test:single -- tests/app.test.ts` runs a single test file.

## High-level architecture

- This is a browser-only mapping sandbox built on Vite and TypeScript. There is no backend or server-side application code in the repository.
- `src/main.ts` is the browser entry point: it renders the page shell, then bootstraps the Leaflet map.
- `src/app.ts` owns the static HTML shell for the page, while `src/lib/map.ts` contains the Leaflet-specific initialization logic.
- `src/config/map.ts` holds the shared default map view and tile-layer settings, so map behavior should be changed there before duplicating configuration in UI code.
- `tests/` is for unit-level coverage around app and config logic; the current scaffold keeps DOM rendering and Leaflet setup separated so non-map logic can be tested without spinning up the full app.

## Key conventions

- Keep the project browser-first and map-focused. New functionality should extend the front-end sandbox instead of introducing backend patterns unless the repository grows in that direction.
- Reuse `src/config/map.ts` for shared map defaults instead of hardcoding center, zoom, or tile URLs in components or feature code.
- Keep HTML generation in `src/app.ts` and Leaflet side effects in `src/lib/map.ts`; that split is what makes the current tests straightforward and keeps DOM-only logic separate from map bootstrapping.
- Follow the current Node/TypeScript toolchain already reflected in `.gitignore`, `package.json`, and the flat ESLint config rather than introducing a second build or test stack.
