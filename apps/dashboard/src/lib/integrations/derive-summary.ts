import { formatUtcSnapshot } from "@/lib/integrations/time";
import type { IntegrationPlatformView } from "@/lib/integrations/merge-catalog";

export interface DerivedWorkspaceSummary {
  connectedPlatforms: number;
  totalPlatforms: number;
  lastFullSyncLabel: string;
  syncHealthScore: number;
  syncHealthLabel: string;
  activeAlerts: number;
}

export function deriveWorkspaceSummaryFromMerged(
  merged: IntegrationPlatformView[],
): DerivedWorkspaceSummary {
  const total = merged.length;
  const connected = merged.filter((m) => m.status === "connected").length;
  const needsAttention = merged.filter((m) => m.status === "needs_attention").length;
  const syncTimes = merged
    .map((m) => m.lastSyncAt)
    .filter((x): x is string => Boolean(x));
  const lastMs = syncTimes.length
    ? Math.max(...syncTimes.map((t) => new Date(t).getTime()))
    : null;
  const lastFullSyncLabel =
    lastMs !== null && !Number.isNaN(lastMs)
      ? formatUtcSnapshot(new Date(lastMs).toISOString())
      : "— · Never synced";

  const syncHealthScore = total ? Math.round((connected / total) * 100) : 0;
  const syncHealthLabel =
    needsAttention > 0
      ? "Needs attention"
      : connected === total
        ? "All verified"
        : "Partial";

  return {
    connectedPlatforms: connected,
    totalPlatforms: total,
    lastFullSyncLabel,
    syncHealthScore,
    syncHealthLabel,
    activeAlerts: needsAttention,
  };
}
