import type {
  SalesOrderRecord,
  SalesOrderSummary,
  SalesMetric,
  SalesOverview,
  ShopifyLiveDataMeta,
  ShopifyOrdersResponse,
} from "@radenergy/shared-types";
import { fetchShopifyOrdersRaw } from "./admin-orders.js";
import {
  getShopifyMissingEnvVars,
  isShopifyConfigured,
} from "./env.js";
import {
  aggregateShopifyOrdersToDailyMetrics,
  buildSalesOverviewFromShopifyMetrics,
  normalizeShopifyOrder,
} from "./normalize.js";

/** @deprecated Config unused; credentials come from SHOPIFY_* environment variables */
export type ShopifyConnectorConfig = Record<string, never>;

const DEFAULT_WINDOW_DAYS = 30;

function periodForDays(days: number): { start: string; end: string } {
  const end = new Date();
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - (days - 1));
  start.setUTCHours(0, 0, 0, 0);
  return {
    start: start.toISOString(),
    end: end.toISOString(),
  };
}

function metaCredentialsMissing(): ShopifyLiveDataMeta {
  const missing = getShopifyMissingEnvVars();
  return {
    liveDataAvailable: false,
    summary:
      "Live Shopify data is unavailable because backend credentials are not configured. Set SHOPIFY_SHOP_DOMAIN and SHOPIFY_ADMIN_ACCESS_TOKEN in apps/api/.env (server-side only; never exposed to the browser).",
    missingEnvironmentVariables: missing.length > 0 ? missing : undefined,
    reason: "credentials_not_configured",
  };
}

function metaUpstreamFailure(): ShopifyLiveDataMeta {
  return {
    liveDataAvailable: false,
    summary:
      "Live Shopify data is unavailable: the Shopify Admin API request failed. Check apps/api/.env for a valid shop domain and Admin API access token.",
    reason: "upstream_error",
  };
}

function metaLiveOk(): ShopifyLiveDataMeta {
  return {
    liveDataAvailable: true,
    summary: "Live data from Shopify Admin API.",
  };
}

/** Strip patterns that could appear in thrown messages (defense in depth). */
function sanitizePublicErrorMessage(e: unknown): string {
  if (!(e instanceof Error)) return "Request failed";
  return e.message
    .replace(/shpat_[a-zA-Z0-9_]+/gi, "[redacted]")
    .replace(/shpca_[a-zA-Z0-9_]+/gi, "[redacted]")
    .replace(/Bearer\s+\S+/gi, "Bearer [redacted]")
    .slice(0, 240);
}

export async function fetchShopifyOrdersAndMetrics(days = DEFAULT_WINDOW_DAYS): Promise<{
  items: SalesOrderRecord[];
  dailyMetrics: SalesMetric[];
  period: { start: string; end: string };
}> {
  const period = periodForDays(days);
  const raw = await fetchShopifyOrdersRaw({
    createdAtMin: period.start,
    createdAtMax: period.end,
  });
  const items = raw.map(normalizeShopifyOrder);
  const dailyMetrics = aggregateShopifyOrdersToDailyMetrics(raw);
  return { items, dailyMetrics, period };
}

export async function fetchShopifyOrdersForApi(
  days: number,
): Promise<ShopifyOrdersResponse> {
  if (!isShopifyConfigured()) {
    return {
      items: [],
      usingLiveData: false,
      meta: metaCredentialsMissing(),
    };
  }
  try {
    const { items } = await fetchShopifyOrdersAndMetrics(days);
    return {
      items,
      usingLiveData: true,
      meta: metaLiveOk(),
    };
  } catch (e) {
    return {
      items: [],
      usingLiveData: false,
      meta: metaUpstreamFailure(),
      error: sanitizePublicErrorMessage(e),
    };
  }
}

export async function fetchSalesOverviewForApi(
  days: number,
): Promise<SalesOverview> {
  const period = periodForDays(days);
  if (!isShopifyConfigured()) {
    return buildSalesOverviewFromShopifyMetrics(
      [],
      period,
      { shopify: "unconfigured", amazon: "none" },
      metaCredentialsMissing(),
    );
  }
  try {
    const { dailyMetrics, period: p } = await fetchShopifyOrdersAndMetrics(days);
    return buildSalesOverviewFromShopifyMetrics(
      dailyMetrics,
      p,
      { shopify: "live", amazon: "none" },
      metaLiveOk(),
    );
  } catch {
    return buildSalesOverviewFromShopifyMetrics(
      [],
      period,
      { shopify: "error", amazon: "none" },
      metaUpstreamFailure(),
    );
  }
}

/** Daily trend for dashboard overview — live Shopify when configured, else empty */
export async function fetchShopifySalesSummary(
  _config: ShopifyConnectorConfig = {},
): Promise<SalesOrderSummary[]> {
  void _config;
  if (!isShopifyConfigured()) return [];
  try {
    const { dailyMetrics } = await fetchShopifyOrdersAndMetrics(DEFAULT_WINDOW_DAYS);
    return dailyMetrics.map((m) => ({
      channel: "shopify",
      date: m.date,
      orderCount: m.orderCount,
      revenueUsd: m.revenueUsd,
    }));
  } catch {
    return [];
  }
}

export { isShopifyConfigured } from "./env.js";
