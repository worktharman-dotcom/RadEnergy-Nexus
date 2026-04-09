import type { IntegrationPlatform, IntegrationStatus } from "@radenergy/shared-types";
import { INTEGRATION_PLATFORMS } from "@radenergy/shared-types";
import type { StatusRow } from "@/lib/integrations/merge-catalog";

const VALID_STATUS = new Set<IntegrationStatus>([
  "connected",
  "needs_attention",
  "not_connected",
]);

/**
 * Produces one row per known platform. Unknown or invalid upstream values default to
 * `not_connected` and `lastSyncAt: null`.
 */
export function normalizeIntegrationStatusItems(raw: unknown): StatusRow[] {
  const byPlatform = new Map<IntegrationPlatform, StatusRow>();

  if (Array.isArray(raw)) {
    for (const it of raw) {
      if (!it || typeof it !== "object") continue;
      const platform = (it as { platform?: unknown }).platform;
      const status = (it as { status?: unknown }).status;
      const lastSyncAt = (it as { lastSyncAt?: unknown }).lastSyncAt;
      if (typeof platform !== "string") continue;
      if (!(INTEGRATION_PLATFORMS as readonly string[]).includes(platform)) continue;
      const p = platform as IntegrationPlatform;
      const st =
        typeof status === "string" && VALID_STATUS.has(status as IntegrationStatus)
          ? (status as IntegrationStatus)
          : "not_connected";
      const last =
        lastSyncAt === null || lastSyncAt === undefined
          ? null
          : typeof lastSyncAt === "string"
            ? lastSyncAt
            : null;
      byPlatform.set(p, { platform: p, status: st, lastSyncAt: last });
    }
  }

  return INTEGRATION_PLATFORMS.map((platform) => {
    return (
      byPlatform.get(platform) ?? {
        platform,
        status: "not_connected" as const,
        lastSyncAt: null,
      }
    );
  });
}
