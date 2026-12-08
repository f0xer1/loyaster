# Architecture decision records

Each record is short: context, options, decision, consequences, and what would make us revisit it.

| #                                              | Decision                                                          |
| ---------------------------------------------- | ----------------------------------------------------------------- |
| [0001](0001-angular-22-standalone-zoneless.md) | Angular 22, standalone, zoneless                                  |
| [0002](0002-signal-stores-rxjs-async.md)       | Feature stores on signals, RxJS for async work, no NgRx           |
| [0003](0003-url-as-source-of-truth.md)         | The URL is the only source of truth for dashboard table state     |
| [0004](0004-mock-api-and-hosting.md)           | json-server inside an Express factory, local and on Vercel        |
| [0005](0005-tailwind-tokens-and-cdk.md)        | Tailwind v4 with design tokens, Angular CDK for behaviour         |
| [0006](0006-data-fetching-and-caching.md)      | Fetching, cancellation, caching and error handling                |
| [0007](0007-roles-and-route-guard.md)          | Mock roles, a route guard and server-side checks                  |
| [0008](0008-testing-strategy.md)               | One test per risky mechanism, one e2e happy path                  |
| [0009](0009-module-boundaries.md)              | Module boundaries enforced by ESLint                              |
| [0010](0010-feature-folder-structure.md)       | Feature folders by role (pages, components, services, store, ...) |
