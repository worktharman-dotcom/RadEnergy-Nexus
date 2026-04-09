/**
 * Normalized reporting models for unified intelligence across Amazon, Shopify,
 * and future marketplaces. No vendor credentials or raw API shapes.
 */

/** Inclusive ISO calendar range for reporting (date-only strings YYYY-MM-DD recommended). */
export interface DateRange {
  start: string;
  end: string;
  /** Optional IANA timezone for interpretation */
  timezone?: string;
}

/** Sales channels for revenue attribution — extensible for new marketplaces */
export type MarketplaceSalesChannel =
  | "amazon"
  | "shopify"
  | "ebay"
  | "walmart"
  | "tiktok"
  | "other_marketplace";

/** Aggregate revenue KPI for a period */
export interface RevenueMetric {
  dateRange: DateRange;
  currency: string;
  totalRevenueUsd: number;
  orderCount: number;
  averageOrderValueUsd: number;
  priorPeriodRevenueUsd?: number;
  growthVsPriorPct?: number;
}

/** Per-channel slice for unified reporting */
export interface ChannelRevenue {
  channel: MarketplaceSalesChannel;
  revenueUsd: number;
  orderCount: number;
  /** 0–1 share of total revenue across channels in the same period */
  shareOfTotalPct: number;
}

/** Inventory health snapshot (cross-marketplace normalized) */
export interface InventoryHealth {
  asOf: string;
  /** 0–100 composite score */
  healthScore: number;
  skusTracked: number;
  /** 0–1 fraction of SKUs with sellable > 0 */
  inStockRate: number;
  lowStockSkuCount: number;
  overstockSkuCount: number;
  atRiskSkuCount: number;
}

/** Per 30/60/90-style planning slice (normalized mock intelligence). */
export interface ReorderHorizonSlice {
  horizonDays: 30 | 60 | 90;
  projectedStockoutDate: string | null;
  suggestedReorderQuantity: number;
  estimatedCapitalUsd: number;
}

/**
 * SKU-level reorder guidance — mock / intelligence output.
 * salesVelocityUnitsPerDay: average units sold per day over the modeled window.
 */
export interface ReorderForecast {
  sku: string;
  title?: string;
  marketplace: MarketplaceSalesChannel;
  currentStock: number;
  salesVelocityUnitsPerDay: number;
  leadTimeDays: number;
  /** null when velocity is zero or undefined (no stockout projected) */
  daysUntilStockout: number | null;
  /** Suggested order-by date (ISO date) */
  reorderDate: string;
  /** Suggested order quantity (units) */
  reorderQuantity: number;
  /** Optional multi-horizon planning (ties to treasury / procurement mocks) */
  horizonSlices?: ReorderHorizonSlice[];
}

export type PurchaseOrderStatus =
  | "draft"
  | "open"
  | "in_transit"
  | "partial"
  | "received"
  | "cancelled";

export interface PurchaseOrder {
  id: string;
  vendorName: string;
  status: PurchaseOrderStatus;
  createdAt: string;
  expectedDeliveryDate: string | null;
  totalValueUsd: number;
  /** Primary channel this PO supports, if applicable */
  marketplace?: MarketplaceSalesChannel;
}

/** Normalized P&L block — amounts in USD unless otherwise noted */
export interface ProfitAndLoss {
  dateRange: DateRange;
  currency: string;
  revenueUsd: number;
  cogsUsd: number;
  marketplaceFeesUsd: number;
  shippingUsd: number;
  adSpendUsd: number;
  refundsUsd: number;
  contributionMarginUsd: number;
  /** 0–1, contribution margin / revenue */
  contributionMarginPct: number;
}

export type MarketingCampaignChannel = "meta" | "klaviyo" | "google" | "other";

export interface CampaignPerformance {
  id: string;
  name: string;
  channel: MarketingCampaignChannel;
  status: string;
  spendUsd: number;
  revenueAttributedUsd: number;
  roas: number;
  impressions?: number;
  clicks?: number;
}

export interface SupportPerformance {
  asOf: string;
  openTicketCount: number;
  resolvedTicketCount24h: number;
  avgFirstResponseMinutes: number;
  avgResolutionHours: number;
  csatScore?: number;
  topTicketCategory?: string;
}

export type AlertSeverity = "info" | "warning" | "critical";

export type AlertSource =
  | MarketplaceSalesChannel
  | "meta"
  | "klaviyo"
  | "gorgias"
  | "system";

/** Cross-workflow alert for intelligence and UI */
export interface Alert {
  id: string;
  severity: AlertSeverity;
  title: string;
  message: string;
  source?: AlertSource;
  createdAt: string;
  /** Optional legacy tag (KPI / overview) — prefer `source` when modeling new data */
  channel?: "amazon" | "shopify" | "meta";
}

export type RecommendationPriority = "low" | "medium" | "high";

/** Action recommendation from intelligence */
export interface Recommendation {
  id: string;
  title: string;
  rationale: string;
  priority: RecommendationPriority;
  relatedSkus?: string[];
  /** Optional workflow area e.g. inventory, finance */
  workflow?: string;
}
