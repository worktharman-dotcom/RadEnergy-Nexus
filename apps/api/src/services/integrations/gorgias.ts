import { createPlaceholderIntegrationService } from "./placeholder-factory.js";

export const gorgiasIntegrationService = createPlaceholderIntegrationService(
  "gorgias",
  ["subdomain", "email", "apiKey"] as const,
  "Gorgias",
);
