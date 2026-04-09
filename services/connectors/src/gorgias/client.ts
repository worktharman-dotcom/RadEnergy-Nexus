import type { SupportMetricsNormalized } from "@radenergy/shared-types";
import { loadGorgiasCredentials, type GorgiasCredentials } from "./env.js";
import { mockSupportMetricsNormalized } from "./mock-support.js";

export interface GorgiasConnector {
  getSupportMetrics(): Promise<SupportMetricsNormalized>;
}

function createConnector(_credentials: GorgiasCredentials): GorgiasConnector {
  return {
    async getSupportMetrics(): Promise<SupportMetricsNormalized> {
      // TODO: Gorgias API — tickets search/stats, satisfaction scores, SLA views.
      void _credentials;
      return mockSupportMetricsNormalized();
    },
  };
}

export function createGorgiasConnector(): GorgiasConnector | null {
  const credentials = loadGorgiasCredentials();
  if (!credentials) {
    return null;
  }
  return createConnector(credentials);
}
