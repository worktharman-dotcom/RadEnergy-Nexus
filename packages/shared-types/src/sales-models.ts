/**
 * Unified sales shapes for connectors, API, and dashboard (no secrets).
 */

export type SalesChannel = "amazon" | "shopify";

/**
 * Daily (or bucket) sales aggregate per channel — normalized for dashboards.
 */
export interface SalesMetric {
  channel: SalesChannel;
  /** UTC calendar date YYYY-MM-DD */
  date: string;
  orderCount: number;
  /** Amount in USD when `currency` is USD; otherwise same numeric as shop currency (see currency). */
  revenueUsd: number;
  units: number;
  currency: string;
}

/**
 * Single order normalized to the same measures as aggregated metrics.
 */
export interface SalesOrderRecord {
  channel: "shopify";
  orderId: string;
  createdAt: string;
  revenueUsd: number;
  units: number;
  currency: string;
}

/**
 * Cross-channel sales overview (e.g. Sales Overview page).
 */
/** Shopify Admin credentials expected on the server (names only — never values). */
export type ShopifyRequiredEnvVar =
  | "SHOPIFY_SHOP_DOMAIN"
  | "SHOPIFY_ADMIN_ACCESS_TOKEN";

/**
 * Safe status for Shopify-backed endpoints. Never includes tokens or secrets.
 */
export interface ShopifyLiveDataMeta {
  liveDataAvailable: boolean;
  /** Human-readable explanation for dashboards */
  summary: string;
  /** Set when credentials are incomplete (variable names only) */
  missingEnvironmentVariables?: ShopifyRequiredEnvVar[];
  reason?: "credentials_not_configured" | "upstream_error";
}

export interface SalesOverview {
  generatedAt: string;
  period: { start: string; end: string };
  /** Daily (or bucket) metrics, may include multiple channels */
  metrics: SalesMetric[];
  totals: {
    revenueUsd: number;
    orders: number;
    units: number;
    aovUsd: number;
  };
  channelMix: Array<{
    channel: SalesChannel;
    revenueUsd: number;
    orders: number;
    /** 0–1 share of total revenue */
    share: number;
  }>;
  sources: {
    shopify: "live" | "unconfigured" | "error";
    amazon: "none";
  };
  /** Present when Shopify is part of this overview; safe for the browser */
  shopifyLiveData?: ShopifyLiveDataMeta;
}

export interface ShopifyOrdersResponse {
  items: SalesOrderRecord[];
  usingLiveData: boolean;
  meta: ShopifyLiveDataMeta;
  /** Sanitized detail when upstream failed (no credentials or response bodies) */
  error?: string;
}
