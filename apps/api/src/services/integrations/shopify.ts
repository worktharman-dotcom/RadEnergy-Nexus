import { createPlaceholderIntegrationService } from "./placeholder-factory.js";

export const shopifyIntegrationService = createPlaceholderIntegrationService(
  "shopify",
  ["shopDomain", "accessToken"] as const,
  "Shopify Admin",
);
