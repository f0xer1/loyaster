# 0002. Feature stores on signals, RxJS for async work

## Context

The brief asks for "Angular Signals for UI state (filters, tabs, sorting) or NgRx/ComponentStore", derived state, and state scoped per feature. It also names `switchMap` and `shareReplay`.

## Options

| Option                                                                                                  | For                                                                                    | Against                                                            |
| ------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| **Injectable stores with `signal` / `computed`, RxJS pipelines bridged by `toObservable` / `toSignal`** | matches "Signals" literally; no dependency; `switchMap` and `shareReplay` stay visible | structure is kept by convention, not by a library                  |
| NgRx SignalStore                                                                                        | ready structure (`withState`, `rxMethod`)                                              | another dependency; part of the code becomes library configuration |
| NgRx ComponentStore                                                                                     | named in the brief                                                                     | observable-first; a step back with signals                         |
| NgRx Store + effects                                                                                    | familiar in large apps                                                                 | global state for two screens; a lot of ceremony                    |
| `httpResource`                                                                                          | least code                                                                             | hides the `switchMap` / `shareReplay` the brief asks to see        |

## Decision

Four small stores, provided in route `providers` so they live and die with their feature:

- `AccountsStore` and `WorkQueueStore` (dashboard)
- `AccountDetailStore` and `PoliciesStore` (account page)

Every store has the same shape: private writable signals, public read-only signals and `computed` values, command methods, and one RxJS pipeline per data source that ends in `toSignal`.

`RoleService` and `SessionStore` in `core/auth` are the only global state: the session belongs to the app, not to a feature.

## Consequences

- Derived values (`total`, `pageCount`, `activeFilterCount`, policy totals, exposure) are `computed` and never stored.
- Components read signals in templates; only pages and the policy dialog inject stores.

## Revisit when

A store grows past ~150 lines, entities need normalising, or a third feature shares state. The migration to SignalStore is mechanical: the same signals and methods.
