# 0003. The URL is the only source of truth for dashboard table state

## Context

Filters, sort and paging must be reflected in query parameters and survive a reload.

## Options

1. URL to store, one direction.
2. The store owns the state and an effect mirrors it into the URL.
3. Query parameters as page `input()`s through `withComponentInputBinding()`.

## Decision

Option 1.

1. `accounts-query.ts` holds two pure functions. `parseAccountsQuery` applies defaults and drops invalid values. `toQueryParams` writes defaults as `null`, so they never appear in the URL.
2. `AccountsStore.query` is `queryParamMap` mapped through `parseAccountsQuery`, with `distinctUntilChanged(isSameQuery)`.
3. A UI event calls `store.patchQuery(partial)`, which only calls `router.navigate` with `queryParamsHandling: 'merge'`. The store never keeps its own copy of the query.
4. Changing a filter, the sort or the page size resets the page to 1.
5. Search text is debounced for 300 ms in the toolbar before it reaches the URL.

Parameters: `tab`, `q`, `status`, `appetite`, `sort`, `order`, `page`, `size`. For example, `/dashboard?tab=pending&status=Active&sort=premium&order=desc&page=2`.

The account page follows the same rule for its client-side lists. `queryState(name, codec)` turns one query param into a signal whose setter only navigates. The pure codecs (`textParam`, `listParam`, `choiceParam`) drop unknown values and write defaults as `null`. Parameters: `policyQ`, `policyFilter`, `policyGroup`, `messageQ`, `messageFilter`, `messageGroup`. Opening and closing the policy dialog preserves them.

## Consequences

- There is no loop: only the UI writes, only the store reads, and `distinctUntilChanged` drops repeated navigations.
- Back and forward buttons, reload and shared links all restore the table without extra code.
- Every filter change is a navigation, and the store depends on `ActivatedRoute`.

## Revisit when

The same store is needed outside a route, for example in a widget. Then pass the query in from outside.
