/**
 * Normalized shapes returned by server-side connectors (API → never includes credentials).
 * TODO: Align field names with live SP-API / Klaviyo / Gorgias payloads when integrated.
 */

/** Single SKU / fulfillment line for inventory views */
export interface NormalizedInventoryLine {
  sku: string;
  sellableQuantity: number;
  inboundQuantity: number;
  reservedQuantity: number;
  /** e.g. FBA, MCF — vendor-specific string normalized for display */
  fulfillmentChannel: string;
  asOf: string;
}

export interface InventoryMetricsNormalized {
  provider: "amazon_sp_api";
  asOf: string;
  totalSellableUnits: number;
  lowStockSkuCount: number;
  lines: NormalizedInventoryLine[];
}

/** Aggregated sales for a period (orders + revenue) */
export interface SalesMetricsNormalized {
  provider: "amazon_sp_api";
  period: {
    start: string;
    end: string;
  };
  orderCount: number;
  revenueUsd: number;
  unitsSold: number;
  currency: string;
}

export interface NormalizedCampaignRow {
  id: string;
  name: string;
  status: string;
  channel: "email" | "sms" | "other";
  sentCount?: number;
  openRate?: number;
  clickRate?: number;
  revenueAttributedUsd?: number;
}

export interface CampaignMetricsNormalized {
  provider: "klaviyo";
  asOf: string;
  campaigns: NormalizedCampaignRow[];
  aggregate: {
    activeCampaigns: number;
    messagesSent30d: number;
    attributedRevenue30dUsd: number;
  };
}

export interface NormalizedSupportChannelSlice {
  channel: string;
  openCount: number;
}

export interface SupportMetricsNormalized {
  provider: "gorgias";
  asOf: string;
  openTickets: number;
  newTickets24h: number;
  resolvedTickets24h: number;
  avgFirstResponseMinutes: number;
  avgResolutionHours: number;
  csatScore?: number;
  ticketsByChannel: NormalizedSupportChannelSlice[];
}

/** API wrapper — safe to send to any client (no secrets) */
export interface ConnectorDataResponse<T> {
  data: T;
  /** True while connector returns fixture data instead of live vendor APIs */
  usingMockData: boolean;
}
