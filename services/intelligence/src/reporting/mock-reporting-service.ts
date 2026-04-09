/**
 * Mock intelligence/reporting service — deterministic fixtures only.
 * TODO: Replace with warehouse + connector-backed pipelines (no credentials here).
 */

import type {
  Alert,
  CampaignPerformance,
  ChannelRevenue,
  DateRange,
  InventoryHealth,
  ProfitAndLoss,
  PurchaseOrder,
  Recommendation,
  ReorderForecast,
  RevenueMetric,
  SupportPerformance,
} from "@radenergy/shared-types";
import { getDefaultMockDateRange } from "./date-range.js";

function rangeOrDefault(range?: DateRange): DateRange {
  return range ?? getDefaultMockDateRange();
}

export function getMockDateRange(range?: DateRange): DateRange {
  return { ...rangeOrDefault(range) };
}

export function getMockRevenueMetric(range?: DateRange): RevenueMetric {
  const dateRange = rangeOrDefault(range);
  return {
    dateRange,
    currency: "USD",
    totalRevenueUsd: 48_920,
    orderCount: 474,
    averageOrderValueUsd: 103.2,
    priorPeriodRevenueUsd: 45_200,
    growthVsPriorPct: 0.083,
  };
}

/** Unified Amazon + Shopify + placeholder marketplaces (shares sum to 1). */
export function getMockChannelRevenue(range?: DateRange): ChannelRevenue[] {
  void range;
  const base = [
    { channel: "amazon" as const, revenueUsd: 30_240, orderCount: 308 },
    { channel: "shopify" as const, revenueUsd: 16_680, orderCount: 148 },
    { channel: "ebay" as const, revenueUsd: 1_500, orderCount: 32 },
    { channel: "tiktok" as const, revenueUsd: 500, orderCount: 18 },
    { channel: "walmart" as const, revenueUsd: 0, orderCount: 0 },
  ];
  const total = base.reduce((a, r) => a + r.revenueUsd, 0);
  return base.map((r) => ({
    channel: r.channel,
    revenueUsd: r.revenueUsd,
    orderCount: r.orderCount,
    shareOfTotalPct: total > 0 ? r.revenueUsd / total : 0,
  }));
}

export function getMockInventoryHealth(): InventoryHealth {
  return {
    asOf: new Date().toISOString(),
    healthScore: 78,
    skusTracked: 128,
    inStockRate: 0.94,
    lowStockSkuCount: 6,
    overstockSkuCount: 9,
    atRiskSkuCount: 14,
  };
}

export function getMockReorderForecasts(): ReorderForecast[] {
  const iso = (d: Date) => d.toISOString().slice(0, 10);
  const today = new Date();
  return [
    {
      sku: "RAD-2002",
      title: "Geiger Counter Pro",
      marketplace: "amazon",
      currentStock: 18,
      salesVelocityUnitsPerDay: 1.2,
      leadTimeDays: 21,
      daysUntilStockout: 15,
      reorderDate: iso(new Date(today.getTime() + 3 * 86400000)),
      reorderQuantity: 120,
    },
    {
      sku: "RAD-4100",
      title: "Calibration Kit",
      marketplace: "amazon",
      currentStock: 8,
      salesVelocityUnitsPerDay: 0.8,
      leadTimeDays: 14,
      daysUntilStockout: 10,
      reorderDate: iso(new Date(today.getTime() + 2 * 86400000)),
      reorderQuantity: 80,
    },
    {
      sku: "RAD-SHOPI-01",
      title: "Dosimeter Bundle",
      marketplace: "shopify",
      currentStock: 44,
      salesVelocityUnitsPerDay: 2.4,
      leadTimeDays: 10,
      daysUntilStockout: 18,
      reorderDate: iso(new Date(today.getTime() + 8 * 86400000)),
      reorderQuantity: 200,
    },
    {
      sku: "RAD-EBAY-LEG",
      title: "Legacy Meter",
      marketplace: "ebay",
      currentStock: 200,
      salesVelocityUnitsPerDay: 0,
      leadTimeDays: 30,
      daysUntilStockout: null,
      reorderDate: iso(today),
      reorderQuantity: 0,
    },
  ];
}

export function getMockPurchaseOrders(): PurchaseOrder[] {
  return [
    {
      id: "PO-2401",
      vendorName: "RadSupply Co.",
      status: "open",
      createdAt: "2026-04-01T12:00:00Z",
      expectedDeliveryDate: "2026-04-22",
      totalValueUsd: 12_400,
      marketplace: "amazon",
    },
    {
      id: "PO-2398",
      vendorName: "MCF Inbound",
      status: "in_transit",
      createdAt: "2026-03-28T09:00:00Z",
      expectedDeliveryDate: "2026-04-14",
      totalValueUsd: 8_200,
      marketplace: "amazon",
    },
    {
      id: "PO-2392",
      vendorName: "Component LLC",
      status: "received",
      createdAt: "2026-03-10T15:00:00Z",
      expectedDeliveryDate: null,
      totalValueUsd: 3_100,
    },
  ];
}

export function getMockProfitAndLoss(range?: DateRange): ProfitAndLoss {
  const dateRange = rangeOrDefault(range);
  const revenueUsd = 48_920;
  const cogsUsd = 22_140;
  const marketplaceFeesUsd = 6_840;
  const shippingUsd = 3_920;
  const adSpendUsd = 4_128;
  const refundsUsd = 1_240;
  const contributionMarginUsd =
    revenueUsd -
    cogsUsd -
    marketplaceFeesUsd -
    shippingUsd -
    adSpendUsd -
    refundsUsd;
  return {
    dateRange,
    currency: "USD",
    revenueUsd,
    cogsUsd,
    marketplaceFeesUsd,
    shippingUsd,
    adSpendUsd,
    refundsUsd,
    contributionMarginUsd,
    contributionMarginPct: contributionMarginUsd / revenueUsd,
  };
}

export function getMockCampaignPerformance(): CampaignPerformance[] {
  return [
    {
      id: "meta-prospecting",
      name: "Prospecting — US",
      channel: "meta",
      status: "active",
      spendUsd: 3_200,
      revenueAttributedUsd: 9_400,
      roas: 2.94,
      impressions: 980_000,
      clicks: 12_400,
    },
    {
      id: "klaviyo-spring",
      name: "Spring launch",
      channel: "klaviyo",
      status: "sent",
      spendUsd: 0,
      revenueAttributedUsd: 4_200,
      roas: 0,
    },
  ];
}

export function getMockSupportPerformance(): SupportPerformance {
  return {
    asOf: new Date().toISOString(),
    openTicketCount: 47,
    resolvedTicketCount24h: 31,
    avgFirstResponseMinutes: 14,
    avgResolutionHours: 6.2,
    csatScore: 4.6,
    topTicketCategory: "Shipping delay",
  };
}

export function getMockAlerts(): Alert[] {
  const now = new Date().toISOString();
  return [
    {
      id: "alt-low-mcf",
      severity: "warning",
      title: "Low MCF stock",
      message: "RAD-2002 is below safety stock (18 sellable).",
      source: "amazon",
      channel: "amazon",
      createdAt: now,
    },
    {
      id: "alt-klaviyo",
      severity: "info",
      title: "Klaviyo flow paused",
      message: "Win-back 90d paused for template review.",
      source: "klaviyo",
      createdAt: now,
    },
    {
      id: "alt-meta",
      severity: "critical",
      title: "Ad spend pacing",
      message: "Meta daily spend is 22% above 7-day average.",
      source: "meta",
      createdAt: now,
    },
  ];
}

export function getMockRecommendations(): Recommendation[] {
  return [
    {
      id: "rec-replen",
      title: "Replenish Amazon FBA for RAD-2002",
      rationale:
        "Velocity and lead time imply stockout before next inbound unless PO is placed this week.",
      priority: "high",
      relatedSkus: ["RAD-2002"],
      workflow: "inventory",
    },
    {
      id: "rec-margin",
      title: "Review TikTok contribution margin",
      rationale:
        "Mock data shows thin margin after fees; validate COGS allocation for bundled SKUs.",
      priority: "medium",
      workflow: "finance",
    },
  ];
}
