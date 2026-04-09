import { createPlaceholderIntegrationService } from "./placeholder-factory.js";

export const metaIntegrationService = createPlaceholderIntegrationService(
  "meta",
  ["appId", "appSecret", "accessToken", "adAccountId"] as const,
  "Meta Ads",
);
