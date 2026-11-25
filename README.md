# Puru

Puru is a pool water-chemistry tracker: you log test-kit readings for your pools, and it calculates the water's balance with the **Langelier Saturation Index (LSI)**, recommends how to correct each chemical, and charts the results over time. I designed and wrote it by hand between April 2020 and May 2021, before AI coding tools, as a Vue 2 + TypeScript progressive web app on a self-hosted Parse Server backend.

**Status:** archived and no longer maintained. The application code is preserved as I wrote it; see [How it was built](#how-it-was-built) for the small 2026 cleanup.

## What it does

- **Reading log:** record temperature and up to eight chemical values for each pool. You can edit or delete any reading later.
- **Water balance (LSI):** when you turn on the LSI option for a reading, Puru calculates the LSI and labels the water as balanced, corrosive or scale-forming.
- **Recommendations:** for each chemical outside its target range, Puru gives treatment guidance. Where a product dose fixes the problem, it shows the amount to add, scaled to the pool's volume in gallons. For chlorine, you choose the product strength. For pH and alkalinity, it lists both muriatic acid and dry acid as options.
- **Manual calculator:** get the same report without saving a reading.
- **Dashboard and history:** line charts of LSI, temperature and each chemical, and a paginated table of every reading.
- **Multiple pools:** each pool has a profile with volume, in-ground or above-ground, finish, heater, spa, pump, chlorinator and other equipment.
- **Accounts and admin:** register, log in, and change your username, email or password. Admins can edit users, grant or revoke the admin role, and mark accounts as disabled. Login doesn't check that flag yet.
- **Installable:** as a progressive web app, it can be installed on a phone and used like a native app.

<details>
<summary>Tracked chemistry and the LSI formula</summary>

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

The calculation is in [`src/mixins/lsi.ts`](src/mixins/lsi.ts):

```
LSI = pH + temperature factor + calcium factor + carbonate alkalinity factor − TDS factor
```

- **Temperature factor:** a cubic fit over the water temperature in °F.
- **Calcium factor:** a log fit over calcium hardness.
- **Carbonate alkalinity factor:** total alkalinity minus the share that comes from cyanuric acid. That share depends on pH, so a lookup table supplies the multiplier for each tenth of pH from 6.5 to 8.5.
- **TDS factor:** a step table over total dissolved solids.

</details>

## Architecture

```mermaid
flowchart LR
  subgraph Client["Browser or installed PWA"]
    Views["Views and components<br/>(Vue 2 + Vuetify)"] --> Store["Vuex modules<br/>pool · user · loading"]
    Router["vue-router guards<br/>auth redirect, data preload"] --> Store
    Store --> Service["ParseService<br/>(Parse JS SDK)"]
  end
  Nginx["nginx container<br/>serves the static build"] -. "HTML, JS, CSS" .-> Client
  Service -- "REST :1337" --> Parse["Parse Server"]
  Parse --> Mongo[("MongoDB")]
  Dashboard["Parse Dashboard<br/>(admin console)"] --> Parse
```

The frontend is a static single-page app. All live data access goes through one service module that wraps the Parse SDK. `PoolService.ts` is an unused leftover from the mock API. The backend lives in a separate repository: Parse Server, MongoDB and Parse Dashboard, run with Docker Compose.

### Three biggest design calls

1. **A backend-as-a-service instead of a custom API.** In April 2020 I started against a mock REST API (axios plus a JSON fixture). Two weeks later, in May 2020, I moved to Parse Server, which gave me users, sessions, roles, permissions and a database without writing a server. That freed me to spend the project on the chemistry and the UI.
2. **Authorization in the data, not just the UI.** Every pool and reading is saved with a Parse ACL that grants read and write access only to the user who saved it and to the `admin` role, and Parse enforces those ACLs on the server.
   - Known gaps:
     - The admin screens are shown based on a per-user `isAdmin` flag that users can write to themselves, so the screens can be unlocked. The data stays protected by the server-side role.
     - When an admin edits someone else's reading or pool, the ACL is rebuilt for the admin, which drops the original owner's access.
3. **One table of chemical constants.** Each chemical's name, abbreviation, target range, chart range, input step and colors live in one object in the `pool` Vuex module. The report cards, range sliders, colors and dashboard charts all read from it, and the dashboard builds one chart per chemical from it. The reading form and the dosing rules still list each chemical by hand.

## How it ran

- **Hosting:** self-hosted on a home server on my local network. The frontend ran as an nginx container (multi-stage Docker build, port 8888). The backend ran as Parse Server, MongoDB and Parse Dashboard containers (Parse on port 1337).
- **Deploy path:** manual. Work went from feature branches to `develop` to a `release/*` branch, and was merged to `master` (git-flow). Most releases are also tagged. I then rebuilt the containers on the server with `docker compose up --build`.
- **CI/CD:** none. Linting ran locally through a pre-commit hook (`lint-staged`).
- **Secrets:** the frontend holds none. The Parse application ID in `src/main.ts` is a public identifier by design; access control comes from user sessions and ACLs. The backend's credentials were set in its Docker Compose environment.

## How I knew it was healthy

This was a single-user home project, and the operations were simple:

- **Monitoring and alerts:** none. Docker's `restart: unless-stopped` policy restarted crashed containers.
- **Logs:** container logs through `docker logs`, plus the browser console. In the app, route guards that fail to load their data redirect to a "network issue" page. Some store actions only log their errors, though, so not every failure reaches that page.
- **Backups:** MongoDB data lived in a host folder mounted into the container. There was no automated backup.

**One thing that broke, and the fix.** New readings were being saved without their LSI value. In `addToPoolHistory` I had written `poolHistory.set("lsi", poolHistory.lsi)`, which reads the field from the brand-new, still-empty Parse object instead of from the reading being saved. The fix was one identifier: `poolReading.lsi`. It's in the commit "fixed lsi bug" from June 3, 2020. In the same commit I replaced the owner-only ACL with the owner-plus-admin ACL described above.

## How it was built

- **Application code (2020–2021):** written entirely by me, by hand. No AI tools were used for the design, the code, the tests or the docs in `documentation/`.
- **2026 showcase cleanup:** written with Claude Code (an AI coding tool). It covers this README, removing four unused leftover files (`Dockerfile.bak`, `ReadingCreateOLD.vue`, an empty `CreateForm.vue`, a `.bak` test) and removing two stale test filenames from `tsconfig.json`. No application code was changed. Two independent AI reviewers (OpenAI Codex and a separate Claude instance) checked the README's claims against the source and git history before it was committed.
- **Testing:** minimal, and an honest weak spot. There's one component test (`LsiReport`), a placeholder test, and the default Cypress scaffold. Behavior was checked by hand. Several files use `// @ts-nocheck`, waiting for a Vue 3 migration that never happened.

## What I learned

- **Pick the boring backend.** Moving to Parse early meant I didn't build auth, permissions or storage myself.
- **Put security where the data is.** ACLs on every save gave the admin role its access without extra server code. UI flags aren't security.
- **Config-driven UI pays off, when you go all the way.** The constants table made range and color changes cheap. The parts I hard-coded per chemical are the parts that stayed expensive.
- **Types and tests are cheaper early.** Turning off type checking to move fast left debt I never paid down, and thin tests meant every change was checked by hand.

## Run it yourself

> **Note:** this is an archived 2020–2021 project. It uses Vue CLI 4, TypeScript 3.9 and ESLint 6, and it hasn't been rebuilt on current versions of Node. Use an older Node release, such as Node 14 or 16, if a modern one fails.

**Backend.** Puru needs a running [Parse Server](https://github.com/parse-community/parse-server):

- Use the app ID `purucalc`.
- Leave schema auto-creation on, which is Parse Server's default. Parse then creates the classes Puru uses on the first write: `_User`, `UserData`, `UserPrivs`, `UserSettings`, `Pool` and `PoolHistory`.
- Create accounts through the app's Register page.
- To use the admin panel, create a role named `admin` in Parse and add your user to it.

The server address is hard-coded in [`src/main.ts`](src/main.ts) as a local-network address from the original setup. Change it to point at your own server:

```ts
Parse.initialize("purucalc")
Parse.serverURL = "http://<your-parse-server>:1337/parse"
```

**Frontend.**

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

<details>
<summary>Project structure</summary>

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

Stack: Vue 2.6 + TypeScript, Vuetify 2, Vuex, vue-router, Vuelidate, ApexCharts, Parse JS SDK, Jest + Vue Test Utils, Cypress, and component docs generated with [vuese](https://vuese.org/) (not in `package.json`; install it separately).

</details>

## License and status

- **License:** none. All rights reserved. The code is shown as a portfolio sample.
- **Status:** archived. The last application release is v0.1.4 on `master`. Later work on `release/v0.1.5` (a gauge-based dashboard, new charts and notes on readings) was never merged. The open GitHub issues hold the roadmap I planned, including a Vue 3 migration, chemical-usage tracking and shareable pools.
