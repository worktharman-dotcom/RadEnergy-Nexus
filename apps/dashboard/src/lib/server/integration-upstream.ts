import type { IntegrationPlatform } from "@radenergy/shared-types";
import { INTEGRATION_PLATFORMS } from "@radenergy/shared-types";

/**
 * Default Fastify `apps/api` URL when `API_URL` is not set (local development).
 * Use 127.0.0.1 so resolution matches typical `.env` examples and avoids localhost edge cases.
 */
export const DEFAULT_LOCAL_API_BASE = "http://127.0.0.1:4000";

/**
 * Base URL for server-side proxy routes (integrations, sales, Shopify).
 *
 * **Source:** `process.env.API_URL`, which Next.js loads from **`apps/dashboard/.env.local`**
 * (and `.env`, `.env.development.local`, etc.) when you run the dashboard from `apps/dashboard`.
 * If unset, {@link DEFAULT_LOCAL_API_BASE} is used and the Integrations UI shows a fallback warning.
 */
export function getUpstreamApiBase(): string {
  const raw = process.env.API_URL?.trim();
  if (raw) return raw.replace(/\/$/, "");
  return DEFAULT_LOCAL_API_BASE;
}

/** True when `API_URL` is set in the dashboard environment (not using the local fallback). */
export function isUpstreamApiUrlExplicit(): boolean {
  return Boolean(process.env.API_URL?.trim());
}

export function forwardWorkspaceId(request: Request): string {
  const h = request.headers.get("x-workspace-id");
  return h && h.trim().length > 0 ? h.trim() : "default";
}

export function isIntegrationPlatform(id: string): id is IntegrationPlatform {
  return (INTEGRATION_PLATFORMS as readonly string[]).includes(id);
}
