# 0004. Mock API and hosting

## Context

The app needs a REST API with filtering, sorting, paging, writes and a few custom endpoints. It must also be reachable from the deployed app.

## Options

1. json-server as a library inside an Express app factory, run locally and as a Vercel function.
2. A separate API service on Render or similar. It sleeps when idle, so the first request takes 30+ seconds.
3. An in-browser mock (MSW or an Angular interceptor). The network tab then shows no real HTTP traffic.

## Decision

Option 1.

- `mock-api/create-server.js` builds the app from `seed.json`.
- `mock-api/server.js` runs it on port 3001 (`npm run start:api`), and the dev server proxies `/api` to it.
- `api/index.js` exports the same factory as a Vercel function, so production also calls `/api` on the same origin. No CORS, no environment-specific URLs.

Custom behaviour:

- `Authorization: Bearer mock-<role>` is required; writes from `viewer` get 403.
- Responses are delayed by 300–600 ms, so loading states are visible.
- `GET /policies/check-unique` checks policy numbers.
- A policy number starting with `FAIL-` makes `POST` / `PATCH` return 500, to demo the rollback.
- `POST /messages/:id/replies` appends a reply and marks the message as responded in one request. A reply starting with `FAIL-` returns 500, to demo the error path.
- `GET /work-queue/counts` returns the tab counters.

## Consequences

- Data lives in memory. Locally it resets on restart; on Vercel it resets when a function instance is recycled, and two instances may briefly disagree. That is acceptable for a demo.

## Revisit when

The data must persist, or requests hit more than one instance often enough to confuse a reviewer.
