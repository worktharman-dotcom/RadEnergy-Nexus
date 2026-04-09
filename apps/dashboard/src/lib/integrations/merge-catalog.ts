import type { IntegrationPlatform, IntegrationStatus } from "@radenergy/shared-types";
import { INTEGRATION_PLATFORM_CATALOG } from "@/lib/mocks/settings-workspace";
import { formatLastSyncLabel } from "@/lib/integrations/time";

export interface IntegrationPlatformView {
  id: IntegrationPlatform;
  name: string;
  shortName: string;
  description: string;
  status: IntegrationStatus;
  lastSyncAt: string | null;
  lastSyncLabel: string;
}

export interface StatusRow {
  platform: IntegrationPlatform;
  status: IntegrationStatus;
  lastSyncAt: string | null;
}

export function mergeCatalogWithStatus(items: StatusRow[]): IntegrationPlatformView[] {
  const map = new Map<IntegrationPlatform, StatusRow>();
  for (const row of items) {
    map.set(row.platform, row);
  }

  return INTEGRATION_PLATFORM_CATALOG.map((c) => {
    const row = map.get(c.id);
    const status: IntegrationStatus = row?.status ?? "not_connected";
    const lastSyncAt = row?.lastSyncAt ?? null;
    return {
      ...c,
      status,
      lastSyncAt,
      lastSyncLabel: formatLastSyncLabel(lastSyncAt),
    };
  });
}
