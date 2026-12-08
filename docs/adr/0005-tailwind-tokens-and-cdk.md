# 0005. Tailwind v4 with design tokens, Angular CDK for behaviour

## Context

The mockups use one dark theme with a small palette and type scale. Several widgets need accessible behaviour: a dialog, menus, a popover and focus trapping.

## Options

- Angular Material: its own visual language, which fights the mockups.
- PrimeNG: version 22 needs a licence key.
- Tailwind UI kits on top of Tailwind: they do not provide Angular behaviour.
- **Tailwind v4 with tokens in `@theme`, plus `@angular/cdk`.**

## Decision

- Tokens live in `src/styles/theme.css` (`@theme`); global rules live in `src/styles/base.css`. There are no component stylesheets.
- Long Tailwind class lists live inside `shared/ui` components (`uiButton`, `ui-badge`, `ui-card`, `ui-paginator` and others). Feature templates read as composition.
- CDK provides `Dialog`, `CdkMenu`, connected overlays and `cdkTrapFocus`.
- Icons come from a small own component with inline SVG paths copied from Lucide (ISC), because `lucide-angular` does not support Angular 22.

## Consequences

- Colour tokens were checked against WCAG AA. Three were darkened or lightened for contrast: `--color-primary-solid`, `--color-link` and `--color-danger-fg`.
- No runtime theme switching; the mockups have only a dark theme.

## Revisit when

A light theme or a second brand is needed. The tokens are already the single place to change.
