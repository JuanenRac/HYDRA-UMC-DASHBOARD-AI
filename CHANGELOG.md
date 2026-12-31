# Changelog

All notable changes to this project are documented here.

## [Unreleased]

- READMEs: the seven translations say which `Host` a forwarded call is answered for without `--allowed-host`, as the English README does.

## [0.3.0] - Narrower relay and no green status for a dead sensor

### Changed

- **The standalone server relays only the calls the dashboard makes,** to the data lake, the detector and the cognitive node; fitting a baseline or writing samples through it is refused.
- **Pages of other sites cannot use the relay:** a call whose `Host` is a foreign name, or whose `Origin` is another page, is refused. If the browser opens the dashboard by a DNS name, give it with `--allowed-host`.

### Fixed

- **A dead or unplugged sensor is no longer shown as "Anomalous: No" in green:** when the detector reports that there is no signal, the panel says "No signal" as a warning.

### Security

- The lock file takes `minimatch` 11.0.31 (development tools only) in place of 11.0.10, which has a medium severity denial of service advisory (GHSA-p9q2-3w37-w9wr).

- READMEs: the safety note says which real machines motion commands have moved (a 3D printer and a pick and place machine, not a CNC or a laser).

### Changed

- The screenshot of the README is taken again from the current page, with made-up samples.

## [0.2.9] - A zero sample count gives no points, boundary tests and measured test counts

### Fixed

- A count of zero (or not a number) asked of `toRulPoints` now gives no points; `slice(-0)` used to keep every sample, so a build setting such as `VITE_RUL_POINTS=0.5` sent the whole series. Test added.

### Added

- Boundary and failure tests for the remaining-useful-life helpers: the limits of the build settings, the inclusive thresholds of the levels, the sample selection, the day formatting and the embedded height message against a hostile frame.

### Changed

- The README in all eight languages states the measured number of automated tests.
- The lock of the shared tools records the current text of `tools/status_lights.py` and `tools/universal_readme_check.py`.
- The name and e-mail of the author are now in the file headers.

## [0.2.8] - Current shared tools and README, no scheduled workflows

- **The shared project tool is refreshed:** `doctor` counts a CHANGELOG note written right under the version heading, and the ecosystem release check reports a clear problem when `repositories` is not a list.
- **The README is regenerated from its source:** the iOS app is listed as SwiftUI in the related repositories, in the eight languages.

- **The shared tool lock no longer names the removed workflow:** `tools/shared_tools.lock.json` drops `dashboard-dispatch.yml`, which is not part of the repository any more.

- **No workflow runs on a timer any more:** the scheduled triggers (and the notice sent to the central dashboard, where there was one) are removed, so GitHub Actions only works on the software of this repository when it changes or when a person starts it.

## [0.2.7] - Hardening and fixes

- **A token file saved with a byte order mark is read:** the static server could not send such a token in a header; the mark is dropped now and a file in another encoding stops the start with a message. Test added.

## [0.2.6]

- **`--log-proxy` writes one line for every forwarded call:** method, path without the query, status and milliseconds, never the token or the body, so an empty panel can be told from a 502 of the upstream. Off by default.

- **The fleet card does not ask the detector while the page is hidden:** the periodic refresh is skipped when the page is not visible (it often sits in a frame nobody sees) and the card refreshes as soon as the page is shown again.
- **The README lists `--allowed-host` in its configuration table, in the eight languages.**
- **The static server can refuse calls that do not come from its own page (`--allowed-host`):** with one or more `HOST:PORT` values, a proxied call whose `Host` is not one of them (a page that reached the port by DNS rebinding) or that carries another `Origin` is answered 403 before any service token is presented. Off by default, so nothing changes until it is set. A test covers it.

- **Simulation of the services that go wrong and come back:** the simulation bench now also runs the clients of the data lake, the anomaly detector and the fleet view against a real local HTTP server that cuts the connection, answers an error, text that is not JSON, a wrong shape, a forbidden status or nothing at all, in an order drawn from a fixed seed, and the gate of the language model against a model that throws, answers nothing, an empty or unsafe text, a label nobody has or a figure that is not in the summary. Every failure comes out as the error of its client with its reason, the call after the service is back works, and the reader always gets a sentence. The evidence level is `simulator`; the run against the real services of the CM5 stays pending.

- Build version synchronized with `hydra-umc.project.json` and the repository-native version source.

## [0.2.5]

- **The SDK pin and the shared tools are up to date:** the SDK dependency names the newest release tag, and the shared tools are the canonical copies again.
- **Dependabot no longer proposes a major TypeScript bump inside the npm group:** `typescript-eslint` declares a peer range for TypeScript below 6.1, so a TypeScript 7 bump made `npm install` stop with ERESOLVE for the whole group of npm updates (one pull request per ecosystem, as before). `.github/dependabot.yml` now ignores major updates of `typescript` until `typescript-eslint` accepts it; minor and patch updates of everything else still arrive together in the one grouped pull request.

- **A simulation bench for the forecast, the small chart and the verifier of narratives:** `tests/simulationBench.test.ts` runs the real forecast, the real geometry of the small chart and the real verifier of the numbers of a narrative on the history of a simulated plant made by a generator with a fixed seed (a drift, noise, a gap, readings that are not numbers) and on summaries drawn from a plant, and states what must hold whatever the history is: the slope of the forecast is the drift and its range holds the true value more than nine times in ten, the points of the chart stay in the box, and a narrative that quotes a figure that is not in the summary is refused and the figure is named. The workflow "Simulation bench" runs it on every change and `docs/SIMULATION.md` describes it.

- **README: the platform statement:** a note says that where the README speaks of the CM5 it means the pilot bench that runs today, and that the target platform of HYDRA-UMC, an NVIDIA Jetson Orin NX 16 GB, is a design that has not been built or tested.
- **The trend summary shows a short-term forecast with its range:** `lib/forecast.ts` fits the least-squares line of the queried series and continues it a quarter of the window ahead (never further than the data reaches back), with the range of a 95 % prediction interval widened for few samples. A window with fewer than five points, no spread in time or a horizon beyond the data gives no forecast, and the panel says so instead of showing a number; points that are not numbers are left out. The line of the panel is in the eight languages. It is a line fit over the points of the data lake, not a model of the machine. 11 tests.

- Build version synchronized with `hydra-umc.project.json` and the repository-native version source.

## [0.2.4] - Dependencies updated: the npm dependencies of the application and of the end-to-end suite move to their latest compatible releases (React 19.3, Vite React plugin 6.1, jsdom 30, Testing Library, axe-core and the type... (and 1 more changes)

- **Dependencies updated:** the npm dependencies of the application and of the end-to-end suite move to their latest compatible releases (React 19.3, Vite React plugin 6.1, jsdom 30, Testing Library, axe-core and the type definitions); TypeScript stays on its current line.

- **The build test of the repository compiles only on CI or when allowed:** for the stacks that compile (`rust`, `go`, `android`, `flutter`, `firmware-c`), `tools/build_test.py` prints `BUILD_TEST=SKIPPED` with exit status 2 on a plain PC, never a pass; `ALLOW_LOCAL_BUILD=1` allows it and a CI runner always may. The `python` and `node` stacks are not locked.

## [0.2.3] - Browser tests with Playwright and axe on the real build in eight languages, run by a separate workflow with a pinned and cached browser, and the list of files of the repository kept in step

- **Browser tests with Playwright and axe-core (`e2e/`),** run on the real build served by `scripts/serve_static.py` against fake services: the page loads without a console or page error or a failed request, a trend summary is computed, a service that is down is reported, the Fleet card appears in the eight languages of the browser, the dark theme holds under both system preferences, axe finds no serious or critical violation in English and Japanese, and the form works from the keyboard. The Chromium is the one of the exact `@playwright/test` version pinned in `e2e/package-lock.json`.
- **A workflow of its own for them (`browser-tests.yml`),** apart from the baseline, so a failed download of the browser cannot turn the main check red; the download is kept in the cache of the runner under a key made from the lock file, the permissions are read-only on the contents, and the screenshots of a failed run are kept for seven days.
- **The README shows a screenshot of the dashboard** (the trend summary and the anomaly check), taken with made-up sample data by `tools/capture_screenshots.mjs`; the list and the captions in the eight languages are in `docs/screenshots.json`.

## [0.2.2] - A numeric verifier for the model sentence, a fleet card with the worst series first and an embedded mode with no header of its own

- **The sentence of a local language model, off by default (`VITE_COGNITIVE_ENABLED=true`):** the Trend Summary asks the cognitive node (`POST /narrative`) for its sentence, sending only the identifiers and the numbers of the summary. Every number in the answer must be one of the figures of the summary, to the decimals it is written with (decimal commas, thousands separators, signs and full-width digits are read; digits of other writing systems are refused); otherwise the page shows the statistical sentence and says why, in the eight languages. Served on its own, `scripts/serve_static.py` forwards `/api/cognitive` (`--cognitive URL`) and only `POST /narrative`, with the token of the node.
- **A Fleet card, off by default (`VITE_FLEET_ENABLED=true`):** a table of every series the anomaly detector follows with its last score, its drift and its state (sustained drift, drifting, anomalous, normal, no data), worst first, and how many maintenance proposals the detector has sent; refreshed every `VITE_FLEET_REFRESH_MS` (15 s by default, 0 for manual), in the eight languages. `scripts/serve_static.py` presents the detector token on `GET /fleet`.
- **The page can run embedded in a frame of STUDIO (`?embed=1`):** it leaves out its own heading and posts its height to the parent, to its own origin only. The side of STUDIO and of the server is described in `docs/LANGUAGE_MODEL_AND_FLEET.md`. New `tests/numberVerifier.test.ts` and `tests/aiFeatures.test.tsx`, and 4 tests of the relay.

- **Development tools brought to their current major versions:** Vitest 5, ESLint 10 with the React hooks rules 7 (the one effect that asks the services when the card appears says so in a comment), and Node.js 22 as the minimum for the tests and the CI. The typecheck, the lint, the 217 tests and the production build pass.

## [0.2.1] - An administrator is told when the server has the remaining-useful-life card closed

- **An administrator is told when the server has the remaining-useful-life card closed:** with the build allowing the card and the server answering that the option is closed, the card is still left out for everybody, but an administrator (read from the role in the access token, only to decide what to show) sees a note that it is closed by the server, in the eight languages. An operator, a viewer, a token that cannot be read and no session see nothing; a missing route, a refused session or a failure are not reported as closed by the server.

## [0.2.0] - The Remaining useful life card also needs the running server to have it open

- **The Remaining useful life card also needs the server to have it open:** with `VITE_RUL_ENABLED=true` the page now reads `GET /api/rul/config` of the server it is served from, once, with the session of STUDIO, and shows the card only for a clear `enabled: true`. A server that has it closed, has no such route, refuses the session, fails, does not answer or answers anything but `{ enabled, maxPoints, timeoutMs }` leaves the card out and the other two panels working. The number of points sent never exceeds the `maxPoints` of the server and the time limit never falls below its `timeoutMs`. With the default build nothing changes and nothing is requested. Served on its own, with no server behind it, the card no longer appears. New `tests/rulServerGate.test.tsx` (the build against an open, a closed, a route-less, a refusing, a failing, a hanging and a nonsense server).

## [0.1.9] - A Remaining useful life card, off by default

- **A Remaining useful life card, off by default.** With `VITE_RUL_ENABLED=true` at build time the page adds a third card that reads the newest anomaly scores of one source from the data lake, asks the anomaly detector for the days until their trend reaches a limit (`POST /rul`, which the detector answers when it runs with `--rul`) and shows the estimate with its range, the explicit states (not enough data, not rising, limit reached), a small chart of the scores and a warning or critical notice by thresholds in days. Without the switch there is no card and no request to the detector. The detector URL, the series, the limit, the number of samples, the thresholds and the time limit are build-time values (`VITE_RUL_*`, see `docs/REMAINING_USEFUL_LIFE.md`); a missing or unusable value falls back to its default. A route that is off, a timeout, an unreachable service, a refused session and a malformed answer are each shown inside the card and never break the page. The texts are in the eight languages. `scripts/serve_static.py` presents the detector token on `POST /rul` too. 25 new tests against a simulated data lake and a simulated detector.

## [0.1.8] - The universal README and its check in the CI

- **README in the universal layout:** the README and its seven translations follow the layout that the four families share (22 sections in a fixed order), with an architecture picture and a repository-structure picture drawn from `docs/architecture.json` and `docs/structure.json`; the CI validator checks both pictures and the file tree.

- **The layout of the README is checked in the CI:** the validator runs `tools/universal_readme_check.py` and lists, as a warning, what differs from the universal layout of the README.

## [0.1.7] - The standalone server presents the Bearer tokens of the services and the Anomaly Check scores the newest samples of a fa

- **The standalone server presents the Bearer tokens of the services.** The anomaly detector can ask for a token even to score a window, and the data lake for its reads; `scripts/serve_static.py` now presents `HYDRA_UMC_DATALAKE_READ_TOKEN` (else `HYDRA_UMC_DATALAKE_TOKEN`) and `HYDRA_UMC_ANOMALY_TOKEN` (each also as `..._FILE`) on the calls the dashboard makes and on no other, so the page never holds them and the proxy cannot be used to fit the baseline or write to the data lake. A server bound to an address other than loopback refuses to start with tokens unless `--allow-tokens-off-loopback` is given. 8 new tests of the script.
- **The Anomaly Check scores the newest samples of a fast source.** It asked the data lake for the last 24 hours with a limit of 5000, which failed with "exactly the requested limit" for any source faster than 0.06 Hz, the very signals the detector exists for. `recentSamples` now reads the catalogue (`GET /series`), derives the length of the window from the rate the series has, widens it when the source slowed down at the end, narrows it when a burst does not fit one answer, and takes the newest N (`before` is the exclusive end of the window). A source with fewer samples than the window says how many it has.
- **A small chart of the series.** The Anomaly Check draws the window it scored and marks the sample that deviates most from the mean when the verdict is anomalous; the Trend Summary draws the series with its lowest and highest samples marked. Inline SVG, readable by a screen reader (the range and the number of samples are real text).
- `scripts/bump-version.mjs` is gone: the explicit `bump` command of the shared project tool is the only way to change the version, and the READMEs no longer list the script.
- **The panels can live behind HYDRA-UMC-SERVER.** Served at `/dashboard-ai` by that server, the page reads the data lake (`/api/ai/datalake`, read-only) and the anomaly detector (`/api/ai/anomaly-detector`) through its relay, with the access token of the person signed in to STUDIO in the same browser (sent only to same-origin addresses, never to an absolute one), so the roles of the server apply and the service tokens stay on the server. A 401 or 403 says what to do on the panel. Served on its own the page behaves as before (`/api/datalake` and `/api/anomaly` through `scripts/serve_static.py`); the build uses relative asset addresses so one build serves both.
- The manifest declares the health route of the service (the page it serves), so the service registry, the ecosystem status of the server and the watchdog know where to probe it.
- **Content-Security-Policy.** `scripts/serve_static.py` sends one with every answer: scripts only from the page itself (no inline scripts, no plugins), no framing, connections only to its own origin. `--connect-src ORIGIN` (repeatable) adds the origins a build with `VITE_DATALAKE_URL`/`VITE_ANOMALY_URL` calls, `--csp off` (or `HYDRA_DASHBOARD_CSP=off`) sends none, and any other `--csp` value is used as the complete policy. Tested.
- **ESLint.** `npm run lint` (which CI already called when present) runs ESLint 9 with the recommended rules, typescript-eslint and the React hooks rules; the two deliberate control-character patterns carry a reasoned exception, the tests may use `any`.
- Building no longer changes the version; raising it is the explicit `bump` command (`python tools/hydra_project_tool.py bump`). The build scripts only report the version they built, and CI fails if a build script runs a bump.
- The banner follows the animated style of the ecosystem banners, with the name, the kind and the technologies of the project.
- Added `tools/hydra_project_tool.py`: the same `validate`, `test`, `version`, `status` and `bump` commands in every repository. The checks run with `HYDRA_UMC_CI=1` and fail if the version changes; only `bump` changes it.

## [0.1.6]

- Maturity is functional: nothing here has been verified on real hardware yet.
- The READMEs say, in the eight languages, what is planned and what has only been tested against fakes, emulators or fixtures, and carry a short safety and security status note.

## [0.1.5] - A cancelled request is not sent

- **Requests:** `fetchWithTimeout` ignored a caller `AbortSignal` that was already cancelled when the call started (the abort event never fires again), so the request still went out and only stopped at the timeout. It now cancels at once without sending anything.
- 70 new tests (140 in all): hostile or broken answers from DATALAKE and the anomaly detector (non-array, HTML pages, bad points, JSON `null` errors), service address handling, narrative gate limits and control characters, and trend-summary edge cases.

## [0.1.4]

- Build version synchronized with `hydra-umc.project.json` and the repository-native version source.
- The licence is written as GPL-3.0-or-later in every header and in the package metadata.

## [0.1.3] - The deployed dashboard can reach its services, and the type check checks

- **Deployment:** the panels called DATALAKE and the anomaly detector on other ports, which neither service allows from a browser (no CORS headers), and `localhost` meant the visitor's own computer. The static server now forwards `/api/datalake/*` and `/api/anomaly/*` to the two loopback services (GET and POST only, bounded sizes, 502 when a service is down; `--datalake` and `--anomaly` choose the upstreams), the app calls those same-origin paths by default, and the Vite dev server proxies the same two paths. A base URL with a path is now joined correctly.
- **Type check:** `npm run typecheck` ran `tsc` on a project with no files and always passed. It now checks the app and the Vite config, the four constructors that the strict settings rejected are fixed, and Vitest moved to 4.x so its types match Vite 8; `npm run build` runs the same check first.
- **Build scripts:** `build.sh`/`build.bat` called `npm install-scripts approve --all`, which older npm versions do not have, and aborted after the version had already been bumped; they now use `npm ci`.
- **Narrative gate:** the "AI"/"Statistical fallback" label is decided by the code path, never by what a provider claims; a failing provider is logged instead of being hidden; and the source, kind and field names must be plain identifiers before they can reach a future language-model prompt.
- **Trend direction:** it is now the slope of the fitted line over the whole series with a noise-aware threshold, so one spike at the end or noise around zero no longer reads as rising or falling.
- **Anomaly check:** it defaults to the vibration kind, and both panels validate the window size and the minutes before sending.
- **Docs:** the base-URL comment no longer claims a rebuild is not needed, the page title has no stale version, the README, manifest and test counts (70 Vitest and 11 unittest tests) are current.

## [0.1.2] - Static server hardening, Portuguese README

- **Directory listings are off:** the static file server (`scripts/serve_static.py`, used to serve the built SPA on the CM5) is the stdlib `SimpleHTTPRequestHandler`, which lists a directory that has no `index.html` file by file; the built `assets/` folder was browsable. A directory without an index is now a 404 (the files in it are still served).
- **Hardening headers and an idle timeout:** every response now carries `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY` and `Referrer-Policy: no-referrer` (nothing in the ecosystem frames this page), and a client that connects and sends nothing is dropped after 15 seconds instead of holding a handler thread forever.
- **Tests:** the static server's tests grow from 4 to 8 (no listing, the hardening headers, path traversal never serves a file outside the root, the dropped idle connection); the Vitest suite is 62.
- **Docs:** the README test counts were out of date (59 Vitest and 4 pytest) and are corrected, and a README in Portuguese (`README_por.md`) joins the other translations.

## [0.1.1] - Dedicated AnomalyCheckPanel test suite

- Added a real render/interaction Vitest suite for `AnomalyCheckPanel`,
  covering the "not fitted yet" operational state, a scored verdict from
  a fitted detector, and the "not enough samples" error - following the
  same real-`node:http`-server, unmocked-fetch pattern already used by
  `TrendSummaryPanel.test.tsx`.

## [0.1.0] - Per-panel render-failure isolation, request timeouts, and content validation

- **Per-panel render-failure isolation:** neither panel had an error
  boundary before this - a render-time exception in one (a malformed
  DATALAKE/ANOMALY-DETECTOR response reaching a component that didn't
  expect its exact shape, for instance) would unmount the entire app,
  since React discards everything above the nearest error boundary on an
  uncaught render error, and there wasn't one. `App.tsx` now wraps each
  panel in its own `ErrorBoundary` (new `components/ErrorBoundary.tsx`),
  so a crash stays contained to that panel's own fallback card while the
  other keeps working. 3 new tests prove the isolation directly (one
  panel throwing, the sibling still rendering normally).
- **Real request timeouts on both HTTP clients:** `datalakeClient.ts` and `anomalyClient.ts` used to
  call `fetch()` directly with no `AbortController` and no timeout at all - a slow or hung DATALAKE/
  ANOMALY-DETECTOR instance (network partition, an overloaded process that accepted the connection but
  never writes a response) left a panel waiting indefinitely. Both now route every request through a
  new shared `fetchWithTimeout()` (5-second default), reported back as a clear, distinguishable
  timeout error instead of a request that simply never resolves.
- **External-content contract validation:** Datalake points and anomaly
  verdicts are now structurally validated at the HTTP client boundary before
  panels calculate with or render them. Malformed numeric values no longer
  reach `toFixed()`, and service-provided identifiers reject control
  characters and excessive length.
- **Provider narrative hardening:** provider narratives reject unsafe control
  and bidirectional-format characters, are trimmed before display, and retain
  the existing safe statistical fallback on every invalid provider response.
- **Public safety contract:** added [`docs/SECURITY.md`](docs/SECURITY.md),
  including deployment boundaries, failure behaviour, and test coverage.

---

## [0.0.9]

- Build version synchronized with `hydra-umc.project.json` and the repository-native version source.

## [0.0.8]

- **`summarize()` links min/max/latest back to the real observation
  they came from.** `TrendSummary` previously reported bare
  min/max/average/latest numbers with no way to check them against
  DATALAKE's own history - a min/max value nobody could trace back to
  when it happened. Added `minTimestamp`/`maxTimestamp`/`latestTimestamp`,
  computed in a single ascending pass over the real, sorted series (ties
  keep the earliest occurrence). `TrendSummaryPanel` now shows a real
  local timestamp under each of Min/Max/Latest. 4 new tests (53/53
  passing).

## [0.0.7] - Fixed a real silent-truncation bug in `queryDatalake`

- Found on code review: DATALAKE's own `GET /query`
  returns points oldest-first, capped at a `limit` that defaults to 1000.
  Both `TrendSummaryPanel` and `AnomalyCheckPanel` query a wide time
  range and treat the tail of the result as "the most recent samples" -
  but a source producing more real samples than that limit within the
  requested range would have been silently truncated to its OLDEST
  samples, not its newest, so "latest"/"most recent window" could
  actually be stale data instead of what the panel claimed it was.
  `queryDatalake` now requests a much larger default limit when a caller
  does not specify one, and fails with a clear `DatalakeApiError` instead
  of silently returning a truncated window whenever the response hits
  exactly the requested limit.

## [0.0.6] - Real static-serving on the CM5 (own port, no Node runtime needed once built)

- **`scripts/serve_static.py`** (new) - real gap found checking the ecosystem against actual CM5 hardware: this project builds a real,
  deployable static SPA (`npm run build` -> `dist/`), but nothing on the
  CM5 ever served it. Deliberately plain stdlib `http.server`, not a
  second Node runtime on the CM5 just to serve pre-built static files.
  No SPA client-side routing exists in this app (checked against
  `src/App.tsx`/`package.json` before writing this, not assumed), so
  this is a plain static file server, not a SPA-fallback-to-index.html
  server - a request for a path with no matching file is a real 404.
- **`scripts/test_serve_static.py`** (new) - real end-to-end tests
  (stdlib `unittest`, not pytest, so this otherwise-pure-JS/TS repo gets
  no new toolchain requirement) against a real `ThreadingHTTPServer`.
- **`systemd/hydra-umc-dashboard-ai.service`** (new) - unit for
  `HYDRA-UMC-OS/provisioning/install_dashboard_ai.sh` (new, that repo).
  Own port (8115)/service, deliberately NOT folded into
  `HYDRA-UMC-SERVER`'s own `public/` the way `HYDRA-UMC-STUDIO` is - this
  dashboard already talks straight to `HYDRA-UMC-DATALAKE`/
  `HYDRA-UMC-ANOMALY-DETECTOR` by their own configured base URLs (see
  `vite.config.ts`'s own comment), so it never needed `SERVER`'s own
  backend, and two independent SPAs sharing one origin risks route/asset
  collisions. Verified end-to-end: a real `npm run build` output served
  by `serve_static.py` returns the real `index.html` and a real hashed
  asset file.

## [0.0.5] - Real AI-provider gate: input/output schema validation and honest fallback

- **`src/lib/aiProvider.ts`** (new) - the real, honest v0 contract an eventual LLM-based "Smart Summary" narrative will have to satisfy. `validateNarrativeRequest()` schema-checks what would be sent to a provider; `validateNarrativeResponse()` schema-checks whatever a provider returns - catching the real "unstructured output" failure mode (a missing/empty/non-string narrative, an absurdly long one, an unrecognized `generatedBy` tag) before it ever reaches the UI. `NO_PROVIDER_CONFIGURED` is the real default provider for v0: no LLM backend exists yet, so it builds its narrative directly from the already-real statistics in `summary.ts`, honestly labeled `statistical-fallback` rather than passed off as AI-generated. `safeGenerateNarrative()` is the real safe entry point: validates the request, calls a provider, validates its response, and falls back to the same real statistical narrative for every real failure mode - a thrown error, or a provider returning malformed/unstructured output - rather than ever showing a broken or empty panel.
- **`TrendSummaryPanel.tsx`** - now calls `safeGenerateNarrative()` after computing a real summary and renders the result (labeled "AI" or "Statistical fallback") alongside the existing stats grid.
- 24 new tests (`aiProvider.test.ts`'s full request/response validation matrix including the real unstructured-output rejection cases, plus a new real end-to-end panel assertion) - 39 total, all passing. Verified live via a real `npm run build`/`vitest run` pass (0.0.4 -> 0.0.5) and the existing real HTTP-server-backed component test now also asserting the real fallback narrative renders.

## [0.0.4]

- Build version synchronized across `hydra-umc.project.json`, `package.json` and the native package lock.

## [0.0.2] - Real Trend Summary and Anomaly Check panels

- **`src/api/datalakeClient.ts`** - real HTTP client (browser `fetch`, no new dependency) for a real, running HYDRA-UMC-DATALAKE instance's `GET /query`. Throws `DatalakeApiError` on any real failure (network, non-2xx, malformed JSON) rather than returning a silently-empty array.
- **`src/api/anomalyClient.ts`** - real HTTP client for a real, running HYDRA-UMC-ANOMALY-DETECTOR instance's `GET /stats` and `POST /detect`. Deliberately does NOT manage that service's shared, in-memory-fitted baseline (a dashboard mutating shared detector state would be a real coupling smell) - checks `/stats` first and surfaces a real "not fitted yet" state distinctly from a generic error via `AnomalyApiError.status`.
- **`src/lib/summary.ts`** - this project's own honest scope for its README's "Smart Summaries" claim: real min/max/average/latest/direction statistics computed from real DATALAKE history, sorted correctly regardless of the order `/query` returned points in - not an LLM-generated summary (that remains separate future work).
- **`src/components/TrendSummaryPanel.tsx`** and **`AnomalyCheckPanel.tsx`** - two real, working panels wired into `App.tsx`, both configurable via `VITE_DATALAKE_URL`/`VITE_ANOMALY_URL` (defaulting to each service's own documented local-dev port, 8095/8097).
- **16 new tests** (`tests/*.test.ts(x)`) - real HTTP round-trips against real `node:http` servers standing in for both siblings' real contracts (not mocked `fetch`), plus real `@testing-library/react` + `user-event` component tests driving a real click through to a real rendered summary.
- **Real bug found and fixed during this pass**: Vitest's own `.tsx` transform for files under `tests/` (outside `tsconfig.app.json`'s `"include": ["src"]`) fell back to the classic JSX runtime, producing a real `ReferenceError: React is not defined` the moment a component test tried to render anything - fixed with an explicit `esbuild: { jsx: 'automatic' }` in `vite.config.ts`.
- **Real cross-service integration verified end-to-end**: a real HYDRA-UMC-DATALAKE and a real HYDRA-UMC-ANOMALY-DETECTOR were started, seeded/fitted with real data, and queried directly with `curl` to confirm both services' real JSON response shapes match this project's own TypeScript types exactly (`DatalakePoint`, `DetectVerdict`) - the concrete proof this project actually "speaks" correctly with both real siblings, not just against test doubles.
- **`build.sh`/`build.bat`** - now run the real test suite (`npm test`) as a required step before compiling; `build.sh` no longer auto-closes its window on completion.
- The hardcoded `APP_VERSION = '1.0.0'` placeholder in the old `App.tsx` (contradicting this ecosystem's real `0.0.x` odometer scheme) is gone - the header no longer claims a version number it doesn't track.

## [0.0.0] - Initial scaffolding

- **React 19 + Vite + TypeScript app** (`src/main.tsx`, `src/App.tsx`,
  `src/index.css`) - reuses HYDRA-UMC-STUDIO's own stack rather than
  introducing a new one, so this can eventually be embedded as a panel
  inside STUDIO itself.
- **`vite.config.ts`** - trimmed-down copy of STUDIO's own config (no
  Tailwind, no API proxy yet - this project has no backend calls of its
  own so far).
- **`scripts/bump-version.mjs`** - identical odometer-style bump script to
  STUDIO's, wired into `npm run build`.
- **`dev.sh` / `dev.bat`** - install dependencies, start the Vite dev
  server on port `5174`.
- **`build.sh` / `build.bat`** - install dependencies, then
  `npm run build` (bump version -> `tsc --noEmit` -> `vite build`).
- The real analytics features described in the README (Smart Summaries,
  Trend Prediction, Anomaly Highlighting, Optimization Tips) are the next
  milestone - they need HYDRA-UMC-DATALAKE and HYDRA-UMC-ANOMALY-DETECTOR
  to exist and expose real data first. This is tracked in the project roadmap.
