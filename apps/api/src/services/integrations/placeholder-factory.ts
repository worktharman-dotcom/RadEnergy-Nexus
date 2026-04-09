import type {
  IntegrationPlatform,
  SyncResult,
} from "@radenergy/shared-types";
import type { IntegrationPlatformService } from "./platform-service.js";
import { validateCredentialFields } from "./validation.js";

/**
 * Builds a typed placeholder connector. Real implementations will replace test/sync with vendor SDK calls.
 */
export function createPlaceholderIntegrationService(
  platform: IntegrationPlatform,
  requiredFieldIds: readonly string[],
  displayName: string,
): IntegrationPlatformService {
  return {
    platform,
    requiredFieldIds,
    validate(fields: Record<string, string>) {
      return validateCredentialFields(requiredFieldIds, fields);
    },
    async testConnection(_credentials: Record<string, string>) {
      void _credentials;
      return {
        ok: true,
        message: `Mock: ${displayName} connection OK (placeholder).`,
      };
    },
    async sync(_credentials: Record<string, string>): Promise<SyncResult> {
      void _credentials;
      const startedAt = new Date().toISOString();
      return {
        ok: true,
        platform,
        jobId: crypto.randomUUID(),
        message: `Mock sync queued for ${displayName} (placeholder).`,
        startedAt,
      };
    },
  };
}
