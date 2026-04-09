import type {
  IntegrationPlatform,
  IntegrationStatus,
} from "@radenergy/shared-types";

interface Entry {
  /** Server-only; never returned by HTTP handlers. */
  credentials: Record<string, string>;
  lastSyncAt: string | null;
  lastTestedAt: string | null;
  lastTestOk: boolean | null;
}

/**
 * In-memory stand-in for a secrets manager / encrypted DB column.
 * Does not persist across process restarts. Never serialize credentials to logs or responses.
 */
export class MockIntegrationCredentialStore {
  private readonly workspaces = new Map<
    string,
    Map<IntegrationPlatform, Entry>
  >();

  private mapFor(workspaceId: string): Map<IntegrationPlatform, Entry> {
    let m = this.workspaces.get(workspaceId);
    if (!m) {
      m = new Map();
      this.workspaces.set(workspaceId, m);
    }
    return m;
  }

  saveCredentials(
    workspaceId: string,
    platform: IntegrationPlatform,
    credentials: Record<string, string>,
  ): void {
    const m = this.mapFor(workspaceId);
    const prev = m.get(platform);
    m.set(platform, {
      credentials: { ...credentials },
      lastSyncAt: prev?.lastSyncAt ?? null,
      lastTestedAt: null,
      lastTestOk: null,
    });
  }

  getCredentials(
    workspaceId: string,
    platform: IntegrationPlatform,
  ): Record<string, string> | undefined {
    const entry = this.mapFor(workspaceId).get(platform);
    if (!entry) return undefined;
    return { ...entry.credentials };
  }

  hasCredentials(workspaceId: string, platform: IntegrationPlatform): boolean {
    const c = this.getCredentials(workspaceId, platform);
    return Boolean(c && Object.keys(c).length > 0);
  }

  recordTestResult(
    workspaceId: string,
    platform: IntegrationPlatform,
    ok: boolean,
  ): void {
    const m = this.mapFor(workspaceId);
    const entry = m.get(platform);
    if (!entry) return;
    entry.lastTestedAt = new Date().toISOString();
    entry.lastTestOk = ok;
  }

  recordSyncStart(workspaceId: string, platform: IntegrationPlatform): void {
    const m = this.mapFor(workspaceId);
    const entry = m.get(platform);
    if (!entry) return;
    entry.lastSyncAt = new Date().toISOString();
  }

  getPublicStatus(
    workspaceId: string,
    platform: IntegrationPlatform,
  ): { status: IntegrationStatus; lastSyncAt: string | null } {
    const entry = this.mapFor(workspaceId).get(platform);
    if (!entry || Object.keys(entry.credentials).length === 0) {
      return { status: "not_connected", lastSyncAt: null };
    }
    if (entry.lastTestOk === true) {
      return { status: "connected", lastSyncAt: entry.lastSyncAt };
    }
    return { status: "needs_attention", lastSyncAt: entry.lastSyncAt };
  }
}

export const mockIntegrationCredentialStore = new MockIntegrationCredentialStore();
