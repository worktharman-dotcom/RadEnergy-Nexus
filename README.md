# RadEnergy Nexus

RadEnergy Nexus is a centralized context brain for the business, unifying Amazon MCF inventory, multi-channel sales (Amazon and Shopify), and advertising performance into a single intelligence surface.

This repository is a **pnpm + Turborepo** monorepo. Phase 1 uses **mock data** and **placeholder connectors**; the API and dashboard are wired so Phase 2 can swap in real integrations without restructuring the tree.

## Layout

| Path | Role |
|------|------|
| `apps/dashboard` | Next.js (App Router) executive dashboard — TypeScript, Tailwind |
| `apps/api` | Node HTTP API (Fastify) — TypeScript |
| `services/connectors` | Placeholder connectors: Amazon MCF, Amazon Sales, Shopify, Meta Ads |
| `services/intelligence` | Placeholder KPI, alerts, and recommendations logic |
| `packages/shared-types` | Shared domain types consumed across apps and services |
| `docs/` | Product and technical docs (see `docs/product-spec.md`) |

## Requirements

- Node.js 20+
- [pnpm](https://pnpm.io/) 9.x (`packageManager` is declared in the root `package.json`)

## Scripts

```bash
pnpm install
pnpm dev
```

`pnpm dev` runs Turborepo: workspace libraries build first, then the API and dashboard dev servers together.

- Dashboard: [http://localhost:3000](http://localhost:3000)
- API: [http://localhost:4000](http://localhost:4000) — health check at `/health`, mock overview at `/v1/overview`

Other useful commands:

```bash
pnpm build      # production builds for all packages
pnpm typecheck  # TypeScript across the workspace
pnpm lint       # ESLint (dashboard and any package that defines lint)
```

## Configuration

Copy `.env.example` to `.env` at the repo root for shared workspace hints. **Local backend secrets for the Fastify API** (including **Shopify Admin** credentials) belong in **`apps/api/.env`** — copy from **`apps/api/.env.example`**. Next.js loads that file at API startup via `dotenv` (see `apps/api/src/index.ts`); values stay **server-side only** and are never sent to the dashboard browser.

Variable names (set in `apps/api/.env`, never committed):

- **`SHOPIFY_SHOP_DOMAIN`** — e.g. `your-store.myshopify.com`
- **`SHOPIFY_ADMIN_ACCESS_TOKEN`** — Admin API access token (`shpat_…`)

If either is missing, Shopify routes return a structured JSON response explaining that live Shopify data is unavailable (no token or secret values in the payload).

### Dashboard ↔ API (integrations)

Integration settings, sales overview, and other features use **Next.js Route Handlers** under `/api/*`. Those handlers proxy to **Fastify** (`apps/api`) using a server-only env var (never sent to the browser).

#### Environment variable (dashboard)

| Variable      | File                              | Purpose |
|---------------|-----------------------------------|---------|
| **`API_URL`** | **`apps/dashboard/.env.local`**   | Base URL of `apps/api`. If unset, local dev uses **`http://127.0.0.1:4000`** and the Integrations page warns that the fallback is active. |

Next.js reads **`apps/dashboard/.env.local`** automatically when you run the dashboard (see [Environment Variables](https://nextjs.org/docs/app/building-your-application/configuring/environment-variables)). Copy `apps/dashboard/.env.example` to **`apps/dashboard/.env.local`** and set:

```bash
API_URL=http://127.0.0.1:4000
```

**Local development:** if **`API_URL` is omitted**, the dashboard uses **`http://127.0.0.1:4000`** as a fallback so integrations still work against a local API. The **Integrations** page then shows a **warning** that the fallback is in use — set `API_URL` in `.env.local` to silence it and to use a non-default API host.

1. Start the API (default [http://127.0.0.1:4000](http://127.0.0.1:4000)):

   ```bash
   pnpm --filter @radenergy/api dev
   ```

2. Create **`apps/dashboard/.env.local`** with `API_URL` as above (recommended even for local dev).

3. **Credentials:** the browser only sends secrets to same-origin routes such as `POST /api/integrations/{platform}/credentials`. Next.js forwards the JSON body to `apps/api` server-side; values are not embedded in the client bundle.

## Architecture notes

- **Connectors** expose async functions that today return static or deterministic mock payloads. Replace internals with OAuth, rate limiting, and vendor APIs in Phase 2.
- **Intelligence** composes connector outputs into KPIs, alerts, and recommendations. The API route `GET /v1/overview` aggregates everything for the dashboard.
- **Shared types** keep the contract stable between the UI and API as schemas evolve.

## License

Private / unspecified — add a `LICENSE` file when you are ready.
