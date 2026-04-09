import { config } from "dotenv";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import cors from "@fastify/cors";
import { buildDashboardOverview } from "@radenergy/intelligence";
import Fastify from "fastify";

const __dirname = dirname(fileURLToPath(import.meta.url));
config({ path: resolve(__dirname, "../.env") });
import { registerConnectorRoutes } from "./routes/connectors.js";
import { registerIntegrationRoutes } from "./routes/integrations.js";
import { registerSalesRoutes } from "./routes/sales.js";
import { registerShopifyRoutes } from "./routes/shopify.js";

const PORT = Number(process.env.PORT ?? 4000);
const HOST = process.env.HOST ?? "0.0.0.0";

async function main(): Promise<void> {
  const app = Fastify({ logger: true });

  await app.register(cors, {
    origin: true,
  });

  app.get("/health", async () => ({ status: "ok" }));

  app.get("/v1/overview", async (_request, reply) => {
    const overview = await buildDashboardOverview();
    return reply.send(overview);
  });

  await registerConnectorRoutes(app);
  await registerIntegrationRoutes(app);
  await registerShopifyRoutes(app);
  await registerSalesRoutes(app);

  await app.listen({ port: PORT, host: HOST });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
