import type {
  InventoryMetricsNormalized,
  SalesMetricsNormalized,
} from "@radenergy/shared-types";
import {
  loadAmazonSpApiCredentials,
  type AmazonSpApiCredentials,
} from "./env.js";
import {
  mockInventoryMetricsNormalized,
  mockSalesMetricsNormalized,
} from "./mock-inventory-sales.js";

export interface AmazonSpApiConnector {
  getInventoryMetrics(): Promise<InventoryMetricsNormalized>;
  getSalesMetrics(): Promise<SalesMetricsNormalized>;
}

function createConnector(_credentials: AmazonSpApiCredentials): AmazonSpApiConnector {
  // Credentials are intentionally only used for future live calls — never attach to return values.
  return {
    async getInventoryMetrics(): Promise<InventoryMetricsNormalized> {
      // TODO: LWA token exchange (client_id + client_secret + refresh_token) then call
      // SP-API e.g. FbaInventoryApi.getInventorySummaries or report-based pipeline.
      void _credentials;
      return mockInventoryMetricsNormalized();
    },

    async getSalesMetrics(): Promise<SalesMetricsNormalized> {
      // TODO: Orders API (getOrders) and/or Sales Analytics / reports for revenue aggregation.
      void _credentials;
      return mockSalesMetricsNormalized();
    },
  };
}

/**
 * Server-only factory. Returns null if env is incomplete — API layer should map to 503.
 */
export function createAmazonSpApiConnector(): AmazonSpApiConnector | null {
  const credentials = loadAmazonSpApiCredentials();
  if (!credentials) {
    return null;
  }
  return createConnector(credentials);
}
