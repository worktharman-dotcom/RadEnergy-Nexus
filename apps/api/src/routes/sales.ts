import { fetchSalesOverviewForApi } from "@radenergy/connectors";
import type { FastifyInstance } from "fastify";

function parseDays(raw: unknown): number {
  const n = typeof raw === "string" ? Number.parseInt(raw, 10) : Number(raw);
  if (!Number.isFinite(n)) return 30;
  return Math.min(90, Math.max(1, n));
}

export async function registerSalesRoutes(app: FastifyInstance): Promise<void> {
  app.get("/v1/sales/overview", async (request, reply) => {
    const q = request.query as { days?: string };
    const days = parseDays(q.days);
    const overview = await fetchSalesOverviewForApi(days);
    return reply.send(overview);
  });
}
