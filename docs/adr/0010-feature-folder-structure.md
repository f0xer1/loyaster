# 0010. Feature folders by role

## Options

| Option                                                                    | For                                                                        | Against                                                    |
| ------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------- |
| Flat: every file of a feature in one folder                               | least nesting                                                              | about 60 files in `account/`; boundaries cannot be checked |
| `data-access/` and `ui/`                                                  | two folders                                                                | API, stores, resolver and maths mixed in one folder        |
| **One folder per role: pages, dialogs, components, services, store, ...** | every file's role is clear from its path; the linter checks the boundaries | more folders                                               |

## Decision

Option 3:

```
features/account/
  account.routes.ts   routes, resolver, guard, store providers
  pages/              routed smart components (account-page)
  dialogs/            routed or opened dialogs (policy form, metric history)
  components/         presentational components: input() in, output() out
  services/           HTTP API services
  store/              signal stores
  resolvers/          route resolvers
  forms/              form model and validators
  utils/              pure functions (maths, filtering, grouping, URL codecs)
  constants/          static configuration (dashboard only)
```

Every component has its own folder: `name.ts` holds only the class, `name.html` the template, `name.spec.ts` the tests. Constants and types used by one component live next to it in `name.constants.ts` and `name.model.ts`. A `name.css` exists only when a component has styles of its own; Tailwind classes live in the template.

## Revisit when

A feature grows past a few pages. Then split it into sub-features.
