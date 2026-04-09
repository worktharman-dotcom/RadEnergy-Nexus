import {
  fetchAmazonMcfInventory,
  fetchAmazonSalesSummary,
  fetchMetaAdsPerformance,
  fetchShopifySalesSummary,
} from "@radenergy/connectors";
import type { DashboardOverview } from "@radenergy/shared-types";
import { evaluateAlerts } from "./alerts/index.js";
import { calculateKpis } from "./kpi/index.js";
import { generateRecommendations } from "./recommendations/index.js";

/** Aggregates connector mocks + intelligence placeholders into one dashboard payload. */
export async function buildDashboardOverview(): Promise<DashboardOverview> {
  const [inventory, amazonSales, shopifySales, metaAds] = await Promise.all([
    fetchAmazonMcfInventory(),
    fetchAmazonSalesSummary(),
    fetchShopifySalesSummary(),
    fetchMetaAdsPerformance(),
  ]);

  const salesTrend = [...amazonSales, ...shopifySales].sort((a, b) =>
    a.date.localeCompare(b.date),
  );

  const kpis = calculateKpis({
    inventory,
    amazonSales,
    shopifySales,
    metaAds,
  });
  const alerts = evaluateAlerts({ inventory });
  const recommendations = generateRecommendations({ inventory });

  return {
    generatedAt: new Date().toISOString(),
    kpis,
    alerts,
    recommendations,
    inventory,
    salesTrend,
    adSpend: metaAds,
  };
}
