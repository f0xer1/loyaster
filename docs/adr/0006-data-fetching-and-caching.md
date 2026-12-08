# 0006. Fetching, cancellation, caching and error handling

## Decision

| Concern                  | Where                                                                    | How                                                                                                                                                                                                           |
| ------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lists with cancellation  | `AccountsStore`, `WorkQueueStore`, `PoliciesStore`, `AccountDetailStore` | `toObservable(source).pipe(switchMap(x => api.load(x).pipe(toLoadState())))`, then `toSignal`. A new query cancels the HTTP request still in flight                                                           |
| Load state               | `shared/models/load-state.ts`, `shared/utils/to-load-state.ts`           | `LoadState<T>` is `loading` / `success` / `error`. `toLoadState()` catches the error per request, so the outer stream survives. `keepPrevious()` keeps the last rows visible while the next page loads        |
| Retry                    | the same stores                                                          | a `reload$` subject merged into the source                                                                                                                                                                    |
| Account detail cache     | `AccountApi.detail(id)`                                                  | a `Map<number, Observable>` with `shareReplay({ bufferSize: 1, refCount: false })`. The resolver and the page share one request. An error evicts the entry; a policy save calls `invalidate(id)`              |
| Current user             | `SessionStore.me$`                                                       | `shareReplay` once per app                                                                                                                                                                                    |
| Policy save              | `PoliciesStore.save()`                                                   | optimistic insert or update, then a targeted rollback on error: the temporary row is removed or the original restored. The submit button is disabled while saving, so saves never overlap                     |
| Policy number uniqueness | `uniquePolicyNoValidator`                                                | `timer(300)` + `switchMap`. Angular unsubscribes from the previous check on every keystroke                                                                                                                   |
| Errors                   | `errorInterceptor`                                                       | maps `HttpErrorResponse` to a typed `ApiError`, shows a toast unless the request carries `SILENT_ERROR`, and rethrows. Callers that show their own message (the dialog, the resolver) mark requests as silent |
| Subscriptions            | components                                                               | `toSignal`, or `takeUntilDestroyed()` for the few manual subscriptions                                                                                                                                        |

## Options considered

`shareReplay` versus a TTL cache versus a query library such as TanStack Query. `shareReplay` is enough here: stores live as long as their route, and every mutation that changes cached data invalidates it explicitly.

## Consequences

`shareReplay` without invalidation serves stale data. The cache exists only where invalidation is explicit.

## Revisit when

Background refresh or a cache shared between features is needed. Then use a query library.
