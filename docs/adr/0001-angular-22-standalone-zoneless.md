# 0001. Angular 22, standalone, zoneless

## Context

The brief asks for Angular 17+ with standalone components and the new control flow. The current stable release is 22.3, and `ng new` creates a zoneless application with OnPush as the default change detection.

## Options

1. Angular 22, zoneless (the CLI default).
2. Angular 22 with `provideZoneChangeDetection()`.
3. Angular 21, to use a component library that has not caught up with 22 yet.

## Decision

Option 1. No `NgModule`, no `zone.js`, `@if` / `@for` / `@switch` everywhere.

## Consequences

- Anything that must repaint the screen goes through a signal or `AsyncPipe`. A plain field mutation does not render. Reactive forms are the main trap: the policy dialog reads `form.statusChanges` through `toSignal` so the submit button updates.
- `@angular/cdk` 22 works without Zone; no other library depends on it.
- TypeScript is pinned to `~6.0.3`, because Angular 22 does not accept TypeScript 7.

## Revisit when

A third-party library needs Zone. Switching is one provider.
