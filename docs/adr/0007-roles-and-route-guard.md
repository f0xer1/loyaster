# 0007. Mock roles, a route guard and server-side checks

## Context

The brief asks for a guard on a role-gated route, with a mock role. There is no login in the mockups.

## Decision

- `RoleService` (`core/auth`) keeps `role` in a signal persisted to `localStorage['uw.role']`. `can(permission)` reads `ROLE_PERMISSIONS`. The role is switched from the avatar menu.
- `authInterceptor` sends `Authorization: Bearer mock-<role>`.
- The policy form is a child route: `/accounts/:id/policies/new` and `/accounts/:id/policies/:policyId/edit`. `roleGuard('policy:write', …)` protects both. Without the permission, the user is sent to `/accounts/:id` with a toast.
- The UI does not render "Add policy", "Edit policy" or "Apply" without the permission.
- The mock API returns 403 for writes from a viewer, so the guard is not the only line of defence.

## Options considered

- Guard the whole account page: viewers would then see nothing of the second screen.
- Guard an artificial `/admin` route that is not in the mockups.
- Only hide buttons: a viewer could still open the form by URL.

## Consequences

Because the dialog is a route, closing it is a navigation. In return, the form has an address, the browser Back button closes it, and the e2e test can open it directly.

## Revisit when

Real authentication arrives. Then the role comes from the token, and the guard stays as it is.
