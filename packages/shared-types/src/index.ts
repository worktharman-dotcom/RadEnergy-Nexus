/** Canonical domain types shared by API, dashboard, connectors, and intelligence. */

import type { Alert, Recommendation } from "./reporting-models.js";

export type {
  Alert,
  AlertSeverity,
  AlertSource,
  CampaignPerformance,
  ChannelRevenue,
  DateRange,
  InventoryHealth,
  MarketingCampaignChannel,
  MarketplaceSalesChannel,
  ProfitAndLoss,
  PurchaseOrder,
  PurchaseOrderStatus,
  Recommendation,
  RecommendationPriority,
  ReorderForecast,
  ReorderHorizonSlice,
  RevenueMetric,
  SupportPerformance,
} from "./reporting-models.js";

export type {
  CapitalRequirement,
  CapitalRequirementPurpose,
  CashAccount,
  CashFlowBucket,
  CashFlowSnapshot,
  InventoryRiskTier,
  PlanningHorizonDays,
  PurchasePlanningItem,
  SupplierShipment,
  SupplierShipmentStatus,
  TreasurySnapshot,
  WorkingCapitalSnapshot,
} from "./financial-operational-models.js";

export type {
  CampaignMetricsNormalized,
  ConnectorDataResponse,
  InventoryMetricsNormalized,
  NormalizedCampaignRow,
  NormalizedInventoryLine,
  NormalizedSupportChannelSlice,
  SalesMetricsNormalized,
  SupportMetricsNormalized,
} from "./connector-metrics.js";

/** @deprecated Use `Alert` from reporting models */
export type { Alert as BusinessAlert } from "./reporting-models.js";

export type {
  IntegrationCredentialInput,
  IntegrationPlatform,
  IntegrationStatus,
  SyncResult,
} from "./integration-models.js";

export { INTEGRATION_PLATFORMS } from "./integration-models.js";

export type {
  SalesChannel,
  SalesMetric,
  SalesOrderRecord,
  SalesOverview,
  ShopifyLiveDataMeta,
  ShopifyOrdersResponse,
  ShopifyRequiredEnvVar,
} from "./sales-models.js";

export type ChannelId = "amazon" | "shopify" | "meta";

export interface InventorySku {
  sku: string;
  title: string;
  sellableUnits: number;
  inboundUnits: number;
  reservedUnits: number;
  channel: "amazon_mcf";
  lastSyncedAt: string;
}

export interface SalesOrderSummary {
  channel: "amazon" | "shopify";
  orderCount: number;
  revenueUsd: number;
  date: string;
}

export interface AdSpendSummary {
  channel: "meta";
  spendUsd: number;
  impressions: number;
  clicks: number;
  roas: number;
  date: string;
}

export interface KpiCard {
  id: string;
  label: string;
  value: string;
  deltaLabel?: string;
  trend?: "up" | "down" | "flat";
}

export interface DashboardOverview {
  generatedAt: string;
  kpis: KpiCard[];
  alerts: Alert[];
  recommendations: Recommendation[];
  inventory: InventorySku[];
  salesTrend: SalesOrderSummary[];
  adSpend: AdSpendSummary[];
}
