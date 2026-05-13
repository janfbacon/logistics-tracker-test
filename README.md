# Logistics Tracker

Angular single-page app for exploring a **logistics dashboard**: mock shipments, vehicle positions on a map, and shipment activity logs. Authentication and data are **in-memory mocks** for local development and demos.

## Features

- **Dashboard** with summary stats (vehicles, shipments in transit) using Angular Material.
- **Map** (Leaflet) for vehicle / route visualization driven by mock GPS data.
- **Shipment logs** tied to mock shipment records.
- **Role-aware routing**: admin-style access to `/dashboard`; drivers can use `/driver` (same dashboard component, guarded for driver role only).

## Tech stack

- [Angular](https://angular.dev/) 21 (standalone components, application builder)
- [Angular Material](https://material.angular.io/) & CDK
- [Leaflet](https://leafletjs.com/) for maps
- [Vitest](https://vitest.dev/) via `ng test`
- TypeScript 5.9, SCSS

## Prerequisites

- **Node.js** (LTS recommended; match your team’s policy)
- **npm** — this repo declares `packageManager` `npm@10.9.2` in `package.json`

## Getting started

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm start
```

Open [http://localhost:4200/](http://localhost:4200/). The app redirects `/` to `/dashboard`; unauthenticated users are sent to `/login`.

## Demo accounts (mock)

| Username | Password  | Role   | Notes                          |
|----------|-----------|--------|--------------------------------|
| `driver1` | `driver123` | driver | Can open `/driver` after login |
| `driver2` | `driver123` | driver | Same as above                  |
| `admin`   | `admin123`  | admin  | Full dashboard access          |

Session state is held in memory only; refresh clears login.

## Routes

| Path        | Guard        | Description                          |
|-------------|--------------|--------------------------------------|
| `/login`    | —            | Sign-in                              |
| `/dashboard`| `authGuard`  | Dashboard (any authenticated user)   |
| `/driver`   | `driverGuard`| Dashboard for **driver** role only   |

Unknown paths redirect to `/dashboard`.

## NPM scripts

| Script        | Command        | Description                    |
|---------------|----------------|--------------------------------|
| `npm start`   | `ng serve`     | Dev server (default port 4200) |
| `npm run build` | `ng build`   | Production build → `dist/`     |
| `npm run watch` | `ng build --watch --configuration development` | Incremental dev build |
| `npm test`    | `ng test`      | Unit tests (Vitest)            |

## Code scaffolding

Generate a new component (and other artifacts) with the Angular CLI:

```bash
ng generate component path/component-name
```

For all schematics:

```bash
ng generate --help
```

See the [Angular CLI documentation](https://angular.dev/tools/cli) for details.

## Additional resources

- [Angular documentation](https://angular.dev/)
- [Angular CLI overview](https://angular.dev/tools/cli)
