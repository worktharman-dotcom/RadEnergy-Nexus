import type { InventorySku } from "@radenergy/shared-types";

/**
 * Placeholder Amazon MCF (Multi-Channel Fulfillment) connector.
 * Replace with OAuth + SP-API calls in Phase 2.
 */
export interface AmazonMcfConnectorConfig {
  /** e.g. seller id — unused in mock */
  sellerId?: string;
}

const MOCK_INVENTORY: InventorySku[] = [
  {
    sku: "RAD-1001",
    title: "Portable Radiation Monitor",
    sellableUnits: 240,
    inboundUnits: 60,
    reservedUnits: 12,
    channel: "amazon_mcf",
    lastSyncedAt: new Date().toISOString(),
  },
  {
    sku: "RAD-2002",
    title: "Geiger Counter Pro",
    sellableUnits: 18,
    inboundUnits: 0,
    reservedUnits: 4,
    channel: "amazon_mcf",
    lastSyncedAt: new Date().toISOString(),
  },
];

export async function fetchAmazonMcfInventory(
  _config: AmazonMcfConnectorConfig = {} as AmazonMcfConnectorConfig
): Promise<InventorySku[]> {
  return JSON.parse(JSON.stringify(MOCK_INVENTORY));
}