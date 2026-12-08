# 0009. Module boundaries enforced by ESLint

## Context

A two-screen app drifts quickly: a component starts calling `HttpClient`, one feature imports another, and `shared` grows a dependency on `core`.

## Decision

Path aliases `@core`, `@shared` and `@features`, and `@typescript-eslint/no-restricted-imports` zones in `eslint.config.js`:

| Layer                                       | May import                                                                            |
| ------------------------------------------- | ------------------------------------------------------------------------------------- |
| `core`                                      | `shared` models and utils; no UI                                                      |
| `shared`                                    | `shared` only; no `core`, no `HttpClient`                                             |
| `shell`                                     | `core`, `shared`; no features, no `HttpClient`                                        |
| `features/x`                                | `core`, `shared`, its own feature; never another feature                              |
| `features/x/components`                     | no `services`, `store`, `resolvers` or `core` (type imports allowed), no `HttpClient` |
| `features/x/services`, `store`, `resolvers` | no `components`, `pages` or `dialogs`                                                 |

Features are reachable only through the router (`loadChildren`). There are no barrel files except `shared/ui/index.ts`. Deep relative imports (`../../`) are forbidden in favour of aliases.

## Consequences

Presentational components take `input()` and emit `output()` and inject nothing. Only pages and dialogs inject stores. A violation fails `npm run lint` and CI.

## Revisit when

The app moves to a monorepo. Then Nx tags replace these rules.
