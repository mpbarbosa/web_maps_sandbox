# web_maps_sandbox

Web cartography sandbox for browser-based map pages built with TypeScript, CSS, HTML, and Leaflet 2.0.0-alpha.1.

## Stack

- Vite for local development and production builds
- TypeScript for app code
- Leaflet 2.0.0-alpha.1 for map rendering
- Vitest for unit tests
- ESLint for linting

## Project structure

- `src/` application code
- `src/config/` map defaults and other shared config
- `src/lib/` browser-facing helpers such as Leaflet setup
- `public/` static assets served as-is
- `tests/` unit tests
- `docs/` project documentation

## Commands

- `npm run dev` start the local Vite dev server
- `npm run build` type-check and build the site into `dist/`
- `npm run preview` preview the built site locally
- `npm run lint` run ESLint across the repository
- `npm run test` run the full Vitest suite once
- `npm run test:watch` run tests in watch mode
- `npm run test:single -- tests/app.test.ts` run one test file

## Notes

- The current scaffold targets Leaflet 2.0.0-alpha.1 and mounts a single map in `src/main.ts`.
- The default map view is configured in `src/config/map.ts`.
