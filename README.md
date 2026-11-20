# Puru

Puru is a pool water-chemistry tracker. You log test-strip or test-kit readings for your pools. Puru calculates the water's balance with the **Langelier Saturation Index (LSI)**, recommends how to correct each chemical, and charts readings over time.

I designed and wrote it by hand between April 2020 and May 2021, before AI coding assistants. The code in this repository is preserved as it was written. Only the README and a few leftover files have been cleaned up since.

## Features

- **Reading log:** record temperature and up to eight chemical values for each pool. You can edit or delete any reading later.
- **Water balance (LSI):** when you turn on the LSI option for a reading, Puru calculates the LSI and labels the water as balanced, corrosive or scale-forming.
- **Recommendations:** for each chemical outside its target range, Puru gives treatment guidance. Where a product dose fixes the problem, it shows the amount to add, scaled to the pool's volume in gallons. For chlorine, you choose the product strength. For pH and alkalinity, it lists both muriatic acid and dry acid as options.
- **Manual calculator:** get the same report without saving a reading.
- **Dashboard:** line charts of LSI, temperature and each chemical. You choose how many readings to show.
- **History:** a paginated table of all readings for the selected pool.
- **Multiple pools:** each pool has a profile with volume, in-ground or above-ground, finish, heater, spa, pump, chlorinator and other equipment.
- **Accounts:** register, log in, and change your username, email or password. Every reading and pool is visible only to its owner and to admins.
- **Admin panel:** admins can edit users, grant or revoke the admin role, and mark accounts as disabled. Login doesn't check this flag yet.
- **Progressive web app:** you can install Puru on a phone and use it like a native app.

### Tracked chemistry

| Measurement | Target range |
| --- | --- |
| Free available chlorine (FAC) | 2–4 ppm |
| Combined chlorine (CC) | 0–0.2 ppm |
| pH | 7.4–7.6 |
| Cyanuric acid (CYA) | 30–60 ppm |
| Total alkalinity | 80–120 ppm |
| Calcium hardness | 150–400 ppm |
| Sodium (salt) | 2700–3500 ppm |
| Total dissolved solids (TDS) | 0–2000 ppm |
| **LSI** | **−0.3 to +0.3** |

### How the LSI is calculated

The calculation is in [`src/mixins/lsi.ts`](src/mixins/lsi.ts):

```
LSI = pH + temperature factor + calcium factor + carbonate alkalinity factor − TDS factor
```

- **Temperature factor:** a cubic fit over the water temperature in °F.
- **Calcium factor:** a log fit over calcium hardness.
- **Carbonate alkalinity factor:** total alkalinity minus the share that comes from cyanuric acid. That share depends on pH, so a lookup table supplies the multiplier for each tenth of pH from 6.5 to 8.5.
- **TDS factor:** a step table over total dissolved solids.

## Tech stack

| Layer | Technology |
| --- | --- |
| UI framework | Vue 2.6, written in TypeScript |
| Component library | Vuetify 2 (Material Design) |
| State and routing | Vuex, with separate `pool`, `user` and `loading` modules, and vue-router with route guards |
| Form validation | Vuelidate |
| Charts | ApexCharts |
| Backend | [Parse Server](https://parseplatform.org/), reached through the Parse JavaScript SDK |
| Testing | Jest with Vue Test Utils for unit tests, Cypress for end-to-end tests |
| Docs | Component docs in [`documentation/`](documentation/components), generated with [vuese](https://vuese.org/). vuese isn't in `package.json`, so it has to be installed separately. |
| Deployment | A multi-stage Docker build that serves the built app with nginx |

## Project structure

```
src/
├── views/          # One component per page (Home, Dashboard, History, ReadingCreate, …)
├── components/     # Reusable UI (ChemicalRow, LsiReport, RecommendChemical, graphs, …)
├── mixins/lsi.ts   # The LSI calculation
├── services/       # ParseService: every call to the backend
├── store/modules/  # Vuex modules: pool, user, loading
└── router/         # Routes, data-loading guards, login redirect
documentation/      # Generated component docs (vuese)
nginx/              # nginx config for the production container
tests/              # Jest unit tests and Cypress end-to-end tests
```

## Running it

> **Note:** this is an archived project from 2020–2021. It uses Vue CLI 4, TypeScript 3.9 and ESLint 6, and it hasn't been rebuilt on current versions of Node. Use an older Node release, such as Node 14 or 16, if a modern one fails.

### Backend

Puru needs a running [Parse Server](https://github.com/parse-community/parse-server):

- Use the app ID `purucalc`.
- Leave schema auto-creation on, which is Parse Server's default. Parse then creates the classes Puru uses on the first write: `_User`, `UserData`, `UserPrivs`, `UserSettings`, `Pool` and `PoolHistory`.
- Create accounts through the app's Register page.
- To use the admin panel, create a role named `admin` in Parse and add your user to it.

The server address is hard-coded in [`src/main.ts`](src/main.ts) as a local-network address from the original setup. Change it to point at your own server:

```ts
Parse.initialize("purucalc")
Parse.serverURL = "http://<your-parse-server>:1337/parse"
```

### Frontend

```bash
npm install
npm run serve        # development server with hot reload
npm run build        # production build, written to dist/
npm run lint         # ESLint + Prettier
npm run test:unit    # Jest
npm run test:e2e     # Cypress
```

Or with Docker:

```bash
docker compose up --build                            # production build on http://localhost:8888
docker compose -f docker-compose-dev.yml up --build  # dev server on http://localhost:8082
```

## History

Development followed git-flow, with `develop` and `release/*` branches. The tags are `v0.1.0`–`v0.1.3` and `v0.1.5`; there is no `v0.1.4` tag. The `master` branch holds the v0.1.4 release, merged from `release/v0.1.4`.

The `release/v0.1.5` branch holds later work that was never merged into `master`: a gauge-based dashboard, new charts and notes on readings. The GitHub issues hold the planned roadmap, including chemical-usage tracking, shareable pools and bottom navigation on mobile.
