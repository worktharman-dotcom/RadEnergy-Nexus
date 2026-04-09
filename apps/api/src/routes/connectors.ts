import type { ConnectorDataResponse } from "@radenergy/shared-types";
import {
  createAmazonSpApiConnector,
  createGorgiasConnector,
  createKlaviyoConnector,
} from "@radenergy/connectors";
import type { FastifyInstance, FastifyReply } from "fastify";

/** Never include secrets or env values in responses or logs. */
function sendNotConfigured(reply: FastifyReply) {
  return reply.status(503).send({
    error: "not_configured" as const,
    message:
      "This connector requires server-side environment variables. Credentials are never sent to clients.",
  });
}

export async function registerConnectorRoutes(app: FastifyInstance): Promise<void> {
  app.get("/v1/connectors/amazon/inventory-metrics", async (_req, reply) => {
    const connector = createAmazonSpApiConnector();
    if (!connector) {
      return sendNotConfigured(reply);
    }
    const data = await connector.getInventoryMetrics();
    const body: ConnectorDataResponse<typeof data> = {
      data,
      usingMockData: true,
    };
    return reply.send(body);
  });

  app.get("/v1/connectors/amazon/sales-metrics", async (_req, reply) => {
    const connector = createAmazonSpApiConnector();
    if (!connector) {
      return sendNotConfigured(reply);
    }
    const data = await connector.getSalesMetrics();
    const body: ConnectorDataResponse<typeof data> = {
      data,
      usingMockData: true,
    };
    return reply.send(body);
  });

  app.get("/v1/connectors/klaviyo/campaign-metrics", async (_req, reply) => {
    const connector = createKlaviyoConnector();
    if (!connector) {
      return sendNotConfigured(reply);
    }
    const data = await connector.getCampaignMetrics();
    const body: ConnectorDataResponse<typeof data> = {
      data,
      usingMockData: true,
    };
    return reply.send(body);
  });

  app.get("/v1/connectors/gorgias/support-metrics", async (_req, reply) => {
    const connector = createGorgiasConnector();
    if (!connector) {
      return sendNotConfigured(reply);
    }
    const data = await connector.getSupportMetrics();
    const body: ConnectorDataResponse<typeof data> = {
      data,
      usingMockData: true,
    };
    return reply.send(body);
  });
}
