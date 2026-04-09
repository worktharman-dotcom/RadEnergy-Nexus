import type { IntegrationCredentialInput } from "@radenergy/shared-types";
import type { FastifyInstance, FastifyRequest } from "fastify";
import { mockIntegrationCredentialStore } from "../services/integrations/mock-credential-store.js";
import {
  getIntegrationService,
  listIntegrationPlatforms,
  parseIntegrationPlatform,
} from "../services/integrations/registry.js";

function workspaceId(request: FastifyRequest): string {
  const h = request.headers["x-workspace-id"];
  return typeof h === "string" && h.trim().length > 0 ? h.trim() : "default";
}

function parseCredentialInput(
  body: unknown,
): IntegrationCredentialInput | null {
  if (body === null || typeof body !== "object" || Array.isArray(body)) {
    return null;
  }
  const fields = (body as { fields?: unknown }).fields;
  if (fields === null || typeof fields !== "object" || Array.isArray(fields)) {
    return null;
  }
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(fields)) {
    if (typeof value === "string") {
      out[key] = value;
    } else if (value !== undefined && value !== null) {
      out[key] = String(value);
    }
  }
  return { fields: out };
}

/**
 * Integration settings API — credentials stay server-side; responses never include secret values.
 */
export async function registerIntegrationRoutes(
  app: FastifyInstance,
): Promise<void> {
  app.post<{
    Params: { platform: string };
    Body: unknown;
  }>("/v1/integrations/:platform/credentials", async (request, reply) => {
    const platform = parseIntegrationPlatform(request.params.platform);
    if (!platform) {
      return reply.status(400).send({ error: "unknown_platform" as const });
    }

    const parsed = parseCredentialInput(request.body);
    if (!parsed) {
      return reply.status(400).send({
        error: "invalid_body" as const,
        message: "Expected { fields: Record<string, string> }.",
      });
    }

    const service = getIntegrationService(platform);
    const validated = service.validate(parsed.fields);
    if (!validated.ok) {
      return reply.status(400).send({
        error: "validation_failed" as const,
        message: validated.error,
      });
    }

    const ws = workspaceId(request);
    mockIntegrationCredentialStore.saveCredentials(
      ws,
      platform,
      validated.normalized,
    );
    request.log.info(
      { platform, workspaceId: ws },
      "integration credentials saved (mock secure store)",
    );

    return reply.send({ ok: true as const, platform });
  });

  app.post<{ Params: { platform: string } }>(
    "/v1/integrations/:platform/test",
    async (request, reply) => {
      const platform = parseIntegrationPlatform(request.params.platform);
      if (!platform) {
        return reply.status(400).send({ error: "unknown_platform" as const });
      }

      const ws = workspaceId(request);
      const creds = mockIntegrationCredentialStore.getCredentials(ws, platform);
      if (!creds) {
        return reply.status(404).send({
          error: "credentials_not_found" as const,
          message: "Save credentials before testing the connection.",
        });
      }

      const service = getIntegrationService(platform);
      const result = await service.testConnection(creds);
      mockIntegrationCredentialStore.recordTestResult(ws, platform, result.ok);

      return reply.send({
        ok: result.ok,
        platform,
        message: result.message,
        testedAt: new Date().toISOString(),
      });
    },
  );

  app.get("/v1/integrations/status", async (request, reply) => {
    const ws = workspaceId(request);
    const items = listIntegrationPlatforms().map((platform) => {
      const { status, lastSyncAt } =
        mockIntegrationCredentialStore.getPublicStatus(ws, platform);
      return { platform, status, lastSyncAt };
    });
    return reply.send({ items });
  });

  app.post<{ Params: { platform: string } }>(
    "/v1/integrations/:platform/sync",
    async (request, reply) => {
      const platform = parseIntegrationPlatform(request.params.platform);
      if (!platform) {
        return reply.status(400).send({ error: "unknown_platform" as const });
      }

      const ws = workspaceId(request);
      const creds = mockIntegrationCredentialStore.getCredentials(ws, platform);
      if (!creds) {
        return reply.status(404).send({
          error: "credentials_not_found" as const,
          message: "Save credentials before triggering a sync.",
        });
      }

      const service = getIntegrationService(platform);
      const syncResult = await service.sync(creds);
      if (syncResult.ok) {
        mockIntegrationCredentialStore.recordSyncStart(ws, platform);
      }

      return reply.send(syncResult);
    },
  );
}
