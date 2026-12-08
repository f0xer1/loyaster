# 0010. Feature folders split into data-access and ui

## Options

| Option                                                                     | For                                                                               | Against                                                              |
| -------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Flat: every file of a feature in one folder                                | least nesting                                                                     | about 25 files in `account/`; the ui/data boundary cannot be checked |
| **`data-access/` and `ui/`, with the page and routes at the feature root** | the boundary is checked by the linter; state and rendering are easy to tell apart | two folders per feature                                              |
| Nx style: `data-access / feature / ui / models / utils`                    | familiar in large monorepos                                                       | five folders for two screens, some of them empty                     |

## Decision

Option 2:

```
features/account/
  account.routes.ts       routes, resolver, guard, store providers
  account-page/           the only smart component of the page
  data-access/            API services, stores, resolver, pure maths
  ui/                     presentational components, one folder each
  policy-form/            the routed dialog, its form model and validators
```

Every component has its own folder: `name.ts` (class only), `name.html`, `name.spec.ts`, and `name.css` only when it has styles of its own. Tailwind classes live in the template, so most components have no stylesheet.

`policy-form/` is a separate folder because the dialog is a second smart component with its own route.

## Revisit when

A feature gets several pages. Then add `pages/`.
