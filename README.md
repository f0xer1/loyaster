# Loyaster

An underwriter workspace with two screens, a **Dashboard** and an **Account** page, backed by a mock REST API.

- **Live demo:** https://loyaster.vercel.app
- **Repository:** https://github.com/f0xer1/loyaster
- **Video walkthrough** (5 min, captions and a voice-over generated with the Kokoro TTS model): [docs/demo/loyaster-demo.mp4](docs/demo/loyaster-demo.mp4)

## Contents

1. [Tech stack](#tech-stack)
2. [Running locally](#running-locally)
3. [State management](#state-management)
4. [Navigation and scrolling](#navigation-and-scrolling)
5. [Data fetching, caching and errors](#data-fetching-caching-and-errors)
6. [AI tools](#ai-tools)
7. [Status: done, not done, next steps](#status)
8. [Deviations from the mockups](#deviations-from-the-mockups)
9. [Trade-offs](#trade-offs)
10. [Project structure](#project-structure)

## Tech stack

| Area      | Choice                                                                                                                                       |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework | **Angular 22.3**: standalone components, zoneless, OnPush by default, `@if` / `@for` / `@switch`                                             |
| Language  | TypeScript 6.0 (`strict`), ESLint `strictTypeChecked` with module-boundary rules                                                             |
| State     | Feature-scoped stores on Angular Signals; RxJS 7.8 for async work                                                                            |
| UI        | Tailwind CSS 4 with design tokens in `@theme`; `@angular/cdk` for dialog, menu, overlay and focus trap; own icon component with Lucide paths |
| Forms     | Reactive forms, typed `NonNullableFormBuilder`, sync and async validators                                                                    |
| Mock API  | json-server 0.17 inside an Express app factory, run locally and as a Vercel function                                                         |
| Tests     | Vitest via the Angular CLI builder, Testing Library, Playwright                                                                              |
| CI        | GitHub Actions: format, lint, unit tests, build; a separate e2e job                                                                          |
| Hosting   | Vercel: the static app plus `/api` as a serverless function on the same origin                                                               |

## Running locally

Requirements: Node 24 and npm.

```bash
npm ci
npm run start:api   # mock API on http://localhost:3001
npm start           # app on http://localhost:4200; /api is proxied to port 3001
```

| Script           | What it does                                                                                                                                |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm test`       | unit tests (Vitest, single run)                                                                                                             |
| `npm run lint`   | ESLint, including module boundaries                                                                                                         |
| `npm run build`  | production build into `dist/loyaster/browser`                                                                                               |
| `npm run e2e`    | Playwright: happy path and navigation; starts the API and the app if they are not running. Run `npx playwright install chromium` once first |
| `npm run format` | Prettier                                                                                                                                    |

### Things to try

- **Role.** Open the avatar menu in the top right and switch between **Underwriter** and **Viewer**. A viewer sees no "Add policy", "Edit" or "Apply" buttons. Opening `/accounts/103/policies/new` directly as a viewer redirects with a message, and the API returns 403 for a viewer's writes.
- **URL state.** Filter, sort, page or switch the work queue tab, then reload or copy the link. On an account, the search, Filter and Group of Policies and Communication work the same way.
- **Back to the list.** Filter "My accounts", open an account, then press **Accounts** in the nav or the breadcrumb: you land on "My accounts" with the same filters. Back returns to the scroll position you left.
- **Rollback.** Add a policy whose number starts with `FAIL-`, for example `FAIL-0001`. The row appears at once, the API returns 500, and the row is removed. The dialog stays open with the values still filled in.
- **Async validation.** Type `17030212` as a policy number: it is already taken.
- **Messages.** In Communication, Filter by state or attachments and Group by sender; the default view keeps new messages first.
- **Replies.** On Maritime Logistics (`/accounts/103`), press **Reply** on a message and send a reply. The message moves to "Responded" with your reply in its thread. A reply that starts with `FAIL-` makes the API return 500: the form stays open with your text and shows the reason.
- **Errors.** Stop the API and reload: each widget shows its own error with a Retry button, and a toast explains the network problem.

The mock API keeps its data in memory. Restart it to get the original seed back.

## State management

**Signals for state, RxJS for async work, no NgRx.** There are two screens and four small stores, each provided in its route's `providers`, so each one lives and dies with its feature. A library would add concepts without removing code. Details and the options considered are in [ADR 0002](docs/adr/0002-signal-stores-rxjs-async.md).

| Store                | Screen    | Holds                                                                                                 |
| -------------------- | --------- | ----------------------------------------------------------------------------------------------------- |
| `AccountsStore`      | Dashboard | the "My accounts" query (read from the URL), the page of rows, total, page count, active filter count |
| `WorkQueueStore`     | Dashboard | the tab (from the URL), items, tab counters                                                           |
| `AccountDetailStore` | Account   | winnability, messages, recommendations, with an optimistic "Applied" overlay                          |
| `PoliciesStore`      | Account   | policies, derived rows and exposure, optimistic save with rollback                                    |

Every store has the same shape:

- private writable signals;
- public read-only signals and `computed` values;
- command methods;
- one RxJS pipeline per data source that ends in `toSignal`.

Derived values are always `computed`, never stored. This covers the table range label, the policies `TOTAL` row with premium-weighted rate change and loss ratio (over the rows the Policies search and filters leave), the exposure chart and the work queue counters.

**The URL is the only source of truth for every list's search, filters, sorting, grouping and page** ([ADR 0003](docs/adr/0003-url-as-source-of-truth.md)):

- Components call `store.patchQuery()`, which only navigates.
- The store only reads `queryParamMap` through a pure `parseAccountsQuery`.
- Defaults are not written to the URL.
- On the account page, `queryState(name, codec)` (`core/navigation/query-state.ts`) gives one query param as a signal. Its setter only navigates. The pure codecs in `shared/utils/query-codec.ts` drop unknown values. The params are prefixed (`policyQ`, `policyFilter`, `policyGroup`, `messageQ`, `messageFilter`, `messageGroup`) so the two panels do not clash. Opening and closing the policy dialog keeps them.
- Search writes to the URL after a 300 ms debounce, with `replaceUrl`, so typing does not fill the history.

For example: `/dashboard?tab=pending&status=Active&sort=premium&order=desc&page=2` or `/accounts/103?policyGroup=line&messageFilter=new`.

## Navigation and scrolling

- **Sticky header.** The header is `position: sticky` only where it leaves enough of the screen: at least 768 × 640 CSS px (a `sticky-header` Tailwind variant). On phones, in short windows and at 200 % zoom it scrolls away with the page (WCAG 1.4.10 Reflow).
- **One offset.** `StickyHeader` measures the header with a `ResizeObserver` and publishes `--app-header-height`. The root's `scroll-padding-top` uses it, which keeps focused elements out from under the header (WCAG 2.4.11), and `ViewportScroller` reads the same value as its anchor offset. Where the header is not sticky the value is 0.
- **Router scrolling** (`withInMemoryScrolling`): a new page starts at the top, Back and Forward restore the position, a fragment scrolls to its element and moves focus to it. Navigations that only change state on the same page (filters, sort, paging, work queue tab, opening and closing the policy dialog) pass `scroll: 'manual'`, so the page does not jump.
- **Late data.** The router scrolls once, right after render, while tables are still skeletons. `ScrollKeeper` re-applies the same target each time the page changes size, until the user scrolls, types or clicks, or for 5 seconds. Without it, Back to the dashboard stopped short and "Accounts" from an account page landed above the section.
- **Accounts.** There is no separate list page: "Accounts" and the breadcrumb open `/dashboard` and scroll to "My accounts" with `element.scrollIntoView()`, and a bare `/accounts` redirects there with its query. The target travels in navigation state (`toSection()`), not as a `#fragment`, so the URL stays clean: a reload or a shared link opens the dashboard at the top, and Back and Forward restore their own position. `QueryMemory` remembers the last query of each page, so these links return to the dashboard with the filters, sort and page it was left with. Clicking the item again while already there scrolls again.
- **Motion.** On the same page the scroll glides: "Accounts" on the dashboard to "My accounts", "Dashboard" back to the top. `ScrollMotion` sets `data-smooth-scroll` on the root, which turns on `scroll-behavior: smooth` unless the user prefers reduced motion. A new page and Back still jump, since the page is still loading or the position is restored. On the same page `ScrollKeeper` stays out, so it cannot cut the animation.
- **Skip link.** "Skip to main content" moves focus to `<main>` without adding `#main` to the URL, which would be a router navigation.

## Data fetching, caching and errors

Full table: [ADR 0006](docs/adr/0006-data-fetching-and-caching.md).

- **Cancellation.**
  - Every list is `toObservable(source).pipe(switchMap(...))`, so a new filter, page or account cancels the request in flight.
  - Search is debounced by 300 ms.
- **Load states.**
  - `LoadState<T>` is `loading`, `success` or `error`. The `toLoadState()` operator catches errors per request, so one failure does not kill the stream.
  - `keepPrevious()` keeps the old rows on screen, dimmed, while the next page loads.
  - Every widget has its own skeleton, empty and error state with Retry.
- **Caching.**
  - `AccountApi.detail(id)` keeps one `shareReplay` stream per account. The route resolver, the title resolver and the page share one request.
  - The account resolver also starts the policies, winnability, messages and recommendations, so they load in parallel with the account instead of after it. Until the account arrives, the shell shows a page skeleton (after 150 ms, so quick navigations do not flash it).
  - An error evicts the entry. Saving a policy calls `invalidate(id)`.
  - The current user is fetched once with `shareReplay`.
- **Optimistic updates.**
  - Saving a policy inserts or updates the row at once, then replaces it with the server response.
  - On error it rolls back only that row: it removes the temporary row or restores the original.
  - "Apply recommendation" works the same way.
- **Errors.**
  - `errorInterceptor` maps every `HttpErrorResponse` to a typed `ApiError` (`network`, `unauthorized`, `forbidden`, `not-found`, `conflict`, `server`), shows a toast and rethrows.
  - Requests whose caller shows its own message carry the `SILENT_ERROR` context token: the resolver, the uniqueness check and the policy save.
  - The resolver sends an unknown account (`/accounts/999`) back to the dashboard with a toast.
- **Auth.** `authInterceptor` adds `Authorization: Bearer mock-<role>` to every `/api` request.
- **Subscriptions.** Components use `toSignal`. Long-lived manual subscriptions use `takeUntilDestroyed()`; one-shot HTTP calls (reply, apply recommendation) complete on their own.
- **No data in components.** Everything shown as content comes from the API: accounts, policies, work queue, goals, news, messages, risks, documents, metric history and the lines of business in the policy form (`GET /api/linesOfBusiness`, cached with `shareReplay`). The fixed lists in the code are vocabulary, not data: domain unions in `shared/models` (statuses, appetites, lifecycle steps, roles) that type the API and validate URL params, and UI options (columns, filters, groupings, quick action labels).

## AI tools

I built this project with AI as the main tool, and I led the work myself.

- **Planning.** I analysed the brief and mockups with Claude and turned them into an
  architecture and a task plan. The key decisions are mine: Signals over NgRx,
  route-scoped stores, URL as the state for lists, json-server with custom endpoints.
- **Delegation.** Claude Code took one task at a time from my plan, under fixed rules:
  standalone components, strict types, no data in components, module boundaries.
- **Review and fixes.** I read every diff. I rejected or reworked changes that broke the
  architecture or missed edge cases, and refined the structure as the project grew.
- **Pipelines.** I set up a plan → implement → lint/test → review → browser check loop,
  and a CI workflow that runs format, lint, tests, build and e2e on every PR.
- **Verification.** Playwright, driven by Claude Code, checked layouts at 768–1920 px,
  keyboard flows and error states. I checked the RxJS flows, the optimistic save and
  rollback, and the forms by hand.

AI wrote most of the code. I decided what to build and how, and I own the result.

## Status

### Done

- [x] **Dashboard:**
  - work queue with tabs (roving tabindex, URL state);
  - portfolio goals, quick actions, market intelligence;
  - "My accounts" with server-side search, status / appetite filters, sort on eleven columns (headers or the Sort menu), paging and page size, all in the URL. Group arranges the rows of the page by status, line or appetite (`group` in the URL, no new request). "+ New" is a stub like the quick actions.
- [x] **Navigation**: the header (greeting and main nav) stays pinned while the page scrolls, on screens at least 768 px wide and 640 px tall. "Accounts" leads to "My accounts" on the dashboard from any page, and is the current item on account pages. See [Navigation and scrolling](#navigation-and-scrolling).
- [x] **Account page:**
  - resolver with a cached detail request;
  - header and "Needs attention";
  - performance metrics with the exposure chart computed from policies; "View history" and "View trend" open the loss ratio and premium by year as a chart and a table;
  - policy summary cards, account status stepper, compliance list;
  - winnability panel with factors, trend and recommendations ("Apply" is a real `PATCH`);
  - communication list loaded with `@defer (on viewport)`, with attachment names and sizes, reply threads, and an inline reply form (reactive form, `POST /messages/:id/replies`);
  - "Account Details" accordion whose counts come from the data: the account's risk assessment items and documents (6 and 2 for Maritime, as in the mockup).
- [x] **Policies:**
  - table with search, status / line filters and grouping, and a derived `TOTAL` row over the rows shown;
  - add and edit in a routed CDK dialog;
  - sync and cross-field validation, plus an async uniqueness check;
  - optimistic save with rollback.
- [x] **Roles:** `roleGuard` on the form routes, hidden actions for viewers, and 403 from the API.
- [x] **Accessibility:**
  - skip link, landmarks, one `h1` per page;
  - `aria-sort` on sortable headers;
  - tables: `@for … track id`, sticky headers inside scrolling tables, hover and focus row highlight, the saved policy row highlighted, one tab stop per row link plus its actions menu;
  - WAI-ARIA tabs, CDK menus and dialog with focus trap and focus return;
  - `aria-invalid` and `aria-describedby` on form errors, `role="status"` / `role="alert"` toasts;
  - AA contrast for text and badges;
  - the whole e2e scenario works with the keyboard alone.
- [x] **Responsive** at 1440, 1280, 1024 and 768 px with no page-level horizontal scroll. Wide tables scroll inside their cards, and the first column of "My accounts" is sticky.
- [x] **Tests:** 58 unit and component tests (Vitest), two Playwright scenarios: the happy path and returning to "My accounts" with the same filters.
- [x] **CI** on every pull request; **lazy-loaded** features; **module boundaries** checked by ESLint.
- [x] **Performance:** about 98 kB initial transfer. The user menu (it brings the CDK overlay) loads after the first paint, the communication list when it scrolls into view.

### Not done (out of scope)

- Brokers, Submissions, Organizations, Goals & Rules and Admin screens. Their navigation items are disabled with a tooltip.
- Global search in the top bar: disabled.
- Opening or downloading attachments: the mock API has no files, only names and sizes.
- Quick actions: each shows an info toast.
- Real authentication and a login screen. The role is a mock switch, as the brief allows.
- Layout below 768 px, light theme, i18n, SSR.

### Next steps

1. Move the policy form to signal-based forms once they are stable, and drop the `toSignal(statusChanges)` bridge.
2. Persist the mock API (SQLite or a hosted JSON store) so the demo survives function restarts.
3. Add component tests for the policy dialog: focus order, error banner, 409 handling.
4. Add visual regression for the shared UI kit.
5. Add a mobile layout: tables become card lists below 768 px.

## Deviations from the mockups

| Mockup                                                                              | Implementation                                                                        | Why                                               |
| ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------- |
| No form, paginator, sort indicators, role switch, or loading / empty / error states | Designed in the same visual language                                                  | Required by the brief, missing from the mockups   |
| 5 policy cards but 4 table rows and "TOTAL (4)"                                     | One policy list feeds both cards and table, so there are 5 rows and "TOTAL (5)"       | One source of truth                               |
| `TOTAL` rate change 6.9 % and loss ratio 58.3 %                                     | Computed from the rows: rate change from premium sums, loss ratio weighted by premium | The mockup totals cannot be derived from the rows |
| Exposure 71.4 / 20 / 8.6 %                                                          | Computed from all policies, with the top 3 lines plus "Other"                         | Same reason                                       |
| Winnability always draws 4 dots                                                     | Weak 1, Medium 2, Strong 3, Very Strong 4 filled dots of 4                            | The scale should carry meaning                    |
| Typos: "Prorerty", "Meduim", "DESICION SUPPORT"                                     | Fixed                                                                                 |                                                   |
| Three date formats                                                                  | One format, `M/D/YY`                                                                  | Consistency                                       |
| "Admin" repeated five times in the navigation                                       | Once                                                                                  |                                                   |
| Work queue tab says "(12)" but shows 6 rows                                         | 12 seeded items; the table scrolls with a sticky header                               | Counters match the data                           |
| Originator "Me" with initials "MK"                                                  | "Me" uses the current user's initials                                                 |                                                   |
| Some messages mention real-estate or auto policies on a marine account              | Left as is                                                                            | It is seed data, not logic                        |

## Trade-offs

- **The policy form is a route, not a component dialog.** Closing it is a navigation, which is more code. In return the form has an address that the guard protects, the Back button closes it, and tests can open it directly.
- **Own stores instead of NgRx.** The structure is kept by convention and tests, not by a library. The largest store is about 140 lines.
- **`shareReplay` only with explicit invalidation.** There is no TTL and no background refresh. Stores live as long as their route, so stale data does not survive navigation.
- **Server-side filtering for tables, client-side aggregation for charts.** The tables scale with data. The exposure chart and totals are computed from the policies already on the page.
- **Search in Communication is client-side.** One account has a handful of messages.
- **The e2e job does not block merges.** Lint, unit tests and build must pass. A browser test on shared runners can be flaky, so its result is shown without blocking.
- **In-memory mock API on Vercel.** There is no extra service to keep awake. Data resets when the function restarts.
- **Timebox.** Required features came first. Optional screens are visible but disabled rather than half-built.

## Project structure

```
src/app/
  core/            app-wide services: HTTP interceptors, API errors, role and session, toasts, navigation and scrolling
  shared/
    models/        API and view types
    utils/         pure functions and RxJS operators
    pipes/         money, percent, date
    ui/            presentational kit: components, directives (button, menu, input, row link), barrel
  shell/           sticky header, top bar, navigation, user menu, toast outlet, 404
  features/
    dashboard/     pages/, components/, services/, store/, utils/, constants/ + routes
    account/       pages/, dialogs/, components/, services/, store/, resolvers/, forms/, utils/ + routes
mock-api/          json-server app factory, seed data, local runner
api/               the same factory as a Vercel function
e2e/               Playwright scenarios
docs/adr/          architecture decision records
```

Each component has its own folder with `name.ts` (class only), `name.html` and `name.spec.ts`; its constants and types sit next to it in `name.constants.ts` and `name.model.ts` ([ADR 0010](docs/adr/0010-feature-folder-structure.md)).

Module boundaries are enforced by ESLint: see [ADR 0009](docs/adr/0009-module-boundaries.md). All decisions are listed in [docs/adr](docs/adr/README.md).
