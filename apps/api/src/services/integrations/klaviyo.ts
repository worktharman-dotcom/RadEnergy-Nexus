import { createPlaceholderIntegrationService } from "./placeholder-factory.js";

export const klaviyoIntegrationService = createPlaceholderIntegrationService(
  "klaviyo",
  ["apiKey"] as const,
  "Klaviyo",
);
