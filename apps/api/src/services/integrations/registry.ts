import type { IntegrationPlatform } from "@radenergy/shared-types";
import { INTEGRATION_PLATFORMS } from "@radenergy/shared-types";
import { amazonIntegrationService } from "./amazon.js";
import type { IntegrationPlatformService } from "./platform-service.js";
import { gorgiasIntegrationService } from "./gorgias.js";
import { klaviyoIntegrationService } from "./klaviyo.js";
import { metaIntegrationService } from "./meta.js";
import { shopifyIntegrationService } from "./shopify.js";

const registry: Record<IntegrationPlatform, IntegrationPlatformService> = {
  amazon: amazonIntegrationService,
  shopify: shopifyIntegrationService,
  meta: metaIntegrationService,
  klaviyo: klaviyoIntegrationService,
  gorgias: gorgiasIntegrationService,
};

export function getIntegrationService(
  platform: IntegrationPlatform,
): IntegrationPlatformService {
  const svc = registry[platform];
  if (!svc) {
    throw new Error(`No integration service for platform: ${platform}`);
  }
  return svc;
}

export function parseIntegrationPlatform(
  raw: string,
): IntegrationPlatform | null {
  return (INTEGRATION_PLATFORMS as readonly string[]).includes(raw)
    ? (raw as IntegrationPlatform)
    : null;
}

export function listIntegrationPlatforms(): readonly IntegrationPlatform[] {
  return INTEGRATION_PLATFORMS;
}
