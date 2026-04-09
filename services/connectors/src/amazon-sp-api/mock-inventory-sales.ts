import type {
  InventoryMetricsNormalized,
  SalesMetricsNormalized,
} from "@radenergy/shared-types";

const AS_OF = () => new Date().toISOString();

/** Fixture inventory — replace with FBA Inventory API / reports parsing. */
export function mockInventoryMetricsNormalized(): InventoryMetricsNormalized {
  const asOf = AS_OF();
  return {
    provider: "amazon_sp_api",
    asOf,
    totalSellableUnits: 770,
    lowStockSkuCount: 2,
    lines: [
      {
        sku: "RAD-1001",
        sellableQuantity: 240,
        inboundQuantity: 60,
        reservedQuantity: 12,
        fulfillmentChannel: "FBA",
        asOf,
      },
      {
        sku: "RAD-2002",
        sellableQuantity: 18,
        inboundQuantity: 0,
        reservedQuantity: 4,
        fulfillmentChannel: "FBA",
        asOf,
      },
      {
        sku: "RAD-3003",
        sellableQuantity: 512,
        inboundQuantity: 120,
        reservedQuantity: 22,
        fulfillmentChannel: "FBA",
        asOf,
      },
    ],
  };
}

/** Fixture sales — replace with Orders API / Sales traffic report aggregation. */
export function mockSalesMetricsNormalized(): SalesMetricsNormalized {
  const end = new Date();
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - 7);
  return {
    provider: "amazon_sp_api",
    period: {
      start: start.toISOString(),
      end: end.toISOString(),
    },
    orderCount: 318,
    revenueUsd: 31240,
    unitsSold: 442,
    currency: "USD",
  };
}
