import type {
  SalesMetric,
  SalesOrderRecord,
  SalesOverview,
  ShopifyLiveDataMeta,
} from "@radenergy/shared-types";
import type { ShopifyRestOrder } from "./admin-orders.js";

function sumLineUnits(lineItems: ShopifyRestOrder["line_items"]): number {
  if (!lineItems?.length) return 0;
  return lineItems.reduce((acc, li) => acc + (Number(li.quantity) || 0), 0);
}

export function normalizeShopifyOrder(order: ShopifyRestOrder): SalesOrderRecord {
  const currency = order.currency ?? "USD";
  const revenue = Number.parseFloat(order.total_price ?? "0") || 0;
  return {
    channel: "shopify",
    orderId: String(order.id),
    createdAt: order.created_at,
    revenueUsd: revenue,
    units: sumLineUnits(order.line_items),
    currency,
  };
}

/** One SalesMetric row per UTC calendar day for Shopify. */
export function aggregateShopifyOrdersToDailyMetrics(
  orders: ShopifyRestOrder[],
): SalesMetric[] {
  const byDate = new Map<
    string,
    { orderCount: number; revenueUsd: number; units: number; currency: string }
  >();

  for (const o of orders) {
    const date = o.created_at.slice(0, 10);
    const rec = normalizeShopifyOrder(o);
    const cur = byDate.get(date) ?? {
      orderCount: 0,
      revenueUsd: 0,
      units: 0,
      currency: rec.currency,
    };
    cur.orderCount += 1;
    cur.revenueUsd += rec.revenueUsd;
    cur.units += rec.units;
    cur.currency = rec.currency;
    byDate.set(date, cur);
  }

  return [...byDate.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, agg]) => ({
      channel: "shopify" as const,
      date,
      orderCount: agg.orderCount,
      revenueUsd: agg.revenueUsd,
      units: agg.units,
      currency: agg.currency,
    }));
}

export function buildSalesOverviewFromShopifyMetrics(
  metrics: SalesMetric[],
  period: { start: string; end: string },
  source: SalesOverview["sources"],
  shopifyLiveData?: ShopifyLiveDataMeta,
): SalesOverview {
  const shopifyMetrics = metrics.filter((m) => m.channel === "shopify");
  const revenueUsd = shopifyMetrics.reduce((s, m) => s + m.revenueUsd, 0);
  const orders = shopifyMetrics.reduce((s, m) => s + m.orderCount, 0);
  const units = shopifyMetrics.reduce((s, m) => s + m.units, 0);
  const aovUsd = orders > 0 ? revenueUsd / orders : 0;

  const amazonRevenue = 0;
  const amazonOrders = 0;
  const totalRev = revenueUsd + amazonRevenue;

  const channelMix: SalesOverview["channelMix"] = [
    {
      channel: "shopify",
      revenueUsd,
      orders,
      share: totalRev > 0 ? revenueUsd / totalRev : orders > 0 ? 1 : 0,
    },
    {
      channel: "amazon",
      revenueUsd: amazonRevenue,
      orders: amazonOrders,
      share: totalRev > 0 ? amazonRevenue / totalRev : 0,
    },
  ];

  return {
    generatedAt: new Date().toISOString(),
    period,
    metrics: shopifyMetrics,
    totals: {
      revenueUsd: revenueUsd + amazonRevenue,
      orders: orders + amazonOrders,
      units,
      aovUsd:
        orders + amazonOrders > 0
          ? (revenueUsd + amazonRevenue) / (orders + amazonOrders)
          : aovUsd,
    },
    channelMix,
    sources: source,
    ...(shopifyLiveData ? { shopifyLiveData } : {}),
  };
}
