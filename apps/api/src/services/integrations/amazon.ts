import { createPlaceholderIntegrationService } from "./placeholder-factory.js";

export const amazonIntegrationService = createPlaceholderIntegrationService(
  "amazon",
  ["clientId", "clientSecret", "refreshToken", "marketplaceIds"] as const,
  "Amazon Selling Partner",
);
