/**
 * Integration settings — safe to share with the dashboard.
 * Secret values must never appear on these types; use IntegrationCredentialInput only on save requests server-side.
 */

export const INTEGRATION_PLATFORMS = [
  "amazon",
  "shopify",
  "meta",
  "klaviyo",
  "gorgias",
] as const;

export type IntegrationPlatform = (typeof INTEGRATION_PLATFORMS)[number];

export type IntegrationStatus =
  | "connected"
  | "needs_attention"
  | "not_connected";

/**
 * Payload for saving credentials. Only sent to the API over TLS.
 * The server must persist securely and never echo `fields` back to clients.
 */
export interface IntegrationCredentialInput {
  fields: Record<string, string>;
}

/**
 * Result of a sync job trigger. Contains no secrets.
 */
export interface SyncResult {
  ok: boolean;
  platform: IntegrationPlatform;
  jobId: string;
  message: string;
  startedAt: string;
}
