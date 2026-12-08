# 0008. Testing strategy

## Decision

Vitest through the Angular CLI `unit-test` builder, Testing Library for component tests, and Playwright for one end-to-end scenario. Unit tests target the mechanisms most likely to break, not a coverage number:

| What                                                                                        | Kind                               |
| ------------------------------------------------------------------------------------------- | ---------------------------------- |
| `parseAccountsQuery` / `toQueryParams`: defaults, invalid values, round trip                | pure functions                     |
| `lossRatioTone`, `MoneyPipe`                                                                | function, pipe                     |
| `toLoadState`, `keepPrevious`                                                               | operators                          |
| `authInterceptor` adds the header for the current role                                      | interceptor                        |
| `errorInterceptor`: 500 shows a toast and rethrows `ApiError`; `SILENT_ERROR` shows nothing | interceptor                        |
| `AccountsStore`: a second query cancels the first request                                   | store with `HttpTestingController` |
| `AccountApi.detail`: two subscribers make one request; `invalidate` makes a new one         | service                            |
| policy totals and exposure maths                                                            | pure functions                     |
| `PoliciesStore.save`: optimistic row, then rollback on error; totals recomputed             | store                              |
| `uniquePolicyNoValidator`: debounce, `pending`, `notUnique`, failed check                   | async validator with fake timers   |
| `roleGuard`: viewer is redirected with a toast, underwriter passes                          | guard with `RouterTestingHarness`  |
| `AccountsTable`: rows render; a header click emits the sort; `aria-sort`                    | component (Testing Library)        |

The e2e scenario (`e2e/happy-path.spec.ts`) covers the following steps:

1. Switch the work queue tab and filter and sort accounts.
2. Reload and check that the state is still there.
3. Search and open Maritime Logistics.
4. Open "Add policy" and type a number that is taken, to see the inline error.
5. Save a valid policy and check that the row appears and TOTAL changes.

## Consequences

- Store tests are tied to the RxJS pipeline. That is acceptable: the pipeline is the thing being assessed.
- The e2e job in CI does not block merges, because a browser test can be flaky on shared runners.

## Options considered

Karma and Jasmine are no longer the default in v22. Jest needs a third-party builder. Cypress is heavier in CI.
