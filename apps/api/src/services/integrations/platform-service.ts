import type {
  IntegrationPlatform,
  SyncResult,
} from "@radenergy/shared-types";

export interface IntegrationPlatformService {
  readonly platform: IntegrationPlatform;
  readonly requiredFieldIds: readonly string[];
  validate(
    fields: Record<string, string>,
  ):
    | { ok: true; normalized: Record<string, string> }
    | { ok: false; error: string };
  testConnection(
    credentials: Record<string, string>,
  ): Promise<{ ok: boolean; message: string }>;
  sync(credentials: Record<string, string>): Promise<SyncResult>;
}
