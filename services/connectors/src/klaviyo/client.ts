import type { CampaignMetricsNormalized } from "@radenergy/shared-types";
import { loadKlaviyoCredentials, type KlaviyoCredentials } from "./env.js";
import { mockCampaignMetricsNormalized } from "./mock-campaigns.js";

export interface KlaviyoConnector {
  getCampaignMetrics(): Promise<CampaignMetricsNormalized>;
}

function createConnector(_credentials: KlaviyoCredentials): KlaviyoConnector {
  return {
    async getCampaignMetrics(): Promise<CampaignMetricsNormalized> {
      // TODO: Klaviyo REST API — campaigns, metrics, reporting (revision-aware headers).
      void _credentials;
      return mockCampaignMetricsNormalized();
    },
  };
}

export function createKlaviyoConnector(): KlaviyoConnector | null {
  const credentials = loadKlaviyoCredentials();
  if (!credentials) {
    return null;
  }
  return createConnector(credentials);
}
