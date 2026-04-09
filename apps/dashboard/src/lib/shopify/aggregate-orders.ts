import type {
  SalesOrderRecord,
  ShopifyLiveDataMeta,
  ShopifyOrdersResponse,
  ShopifyRequiredEnvVar,
} from "@radenergy/shared-types";

const REQUIRED_ENV: ReadonlySet<string> = new Set([
  "SHOPIFY_SHOP_DOMAIN",
  "SHOPIFY_ADMIN_ACCESS_TOKEN",
]);

function parseMeta(
  raw: unknown,
  usingLiveData: boolean,
): ShopifyLiveDataMeta {
  if (!raw || typeof raw !== "object") {
    return {
      liveDataAvailable: usingLiveData,
      summary: usingLiveData
        ? "Live Shopify orders."
        : "Live Shopify data is unavailable.",
    };
  }
  const x = raw as Record<string, unknown>;
  const live = x.liveDataAvailable === true;
  const summary =
    typeof x.summary === "string" && x.summary.length > 0
      ? x.summary
      : usingLiveData
        ? "Live Shopify orders."
        : "Live Shopify data is unavailable.";
  const missingRaw = x.missingEnvironmentVariables;
  const missingEnvironmentVariables = Array.isArray(missingRaw)
    ? missingRaw.filter(
        (v): v is ShopifyRequiredEnvVar =>
          typeof v === "string" && REQUIRED_ENV.has(v),
      )
    : undefined;
  const reason =
    x.reason === "credentials_not_configured" || x.reason === "upstream_error"
      ? x.reason
      : undefined;
  return {
    liveDataAvailable: live,
    summary,
    missingEnvironmentVariables:
      missingEnvironmentVariables && missingEnvironmentVariables.length > 0
        ? missingEnvironmentVariables
        : undefined,
    reason,
  };
}

export function parseShopifyOrdersResponse(
  raw: unknown,
): ShopifyOrdersResponse | null {
  if (!raw || typeof raw !== "object") return null;
  const o = raw as Record<string, unknown>;
  if (!Array.isArray(o.items)) return null;

  const items: SalesOrderRecord[] = [];
  for (const it of o.items) {
    if (!it || typeof it !== "object") continue;
    const x = it as Record<string, unknown>;
    if (x.channel !== "shopify") continue;
    if (typeof x.orderId !== "string" || typeof x.createdAt !== "string") continue;
    if (typeof x.revenueUsd !== "number" || typeof x.units !== "number") continue;
    if (typeof x.currency !== "string") continue;
    items.push({
      channel: "shopify",
      orderId: x.orderId,
      createdAt: x.createdAt,
      revenueUsd: x.revenueUsd,
      units: x.units,
      currency: x.currency,
    });
  }

  const usingLiveData = o.usingLiveData === true;
  const error = typeof o.error === "string" ? o.error : undefined;
  const meta = parseMeta(o.meta, usingLiveData);

  return { items, usingLiveData, meta, error };
}

export function aggregateOrderRecords(items: SalesOrderRecord[]): {
  orders: number;
  revenueUsd: number;
  units: number;
  aovUsd: number;
  currencies: string[];
} {
  const orders = items.length;
  const revenueUsd = items.reduce((s, i) => s + i.revenueUsd, 0);
  const units = items.reduce((s, i) => s + i.units, 0);
  const aovUsd = orders > 0 ? revenueUsd / orders : 0;
  const currencies = [...new Set(items.map((i) => i.currency))];
  return { orders, revenueUsd, units, aovUsd, currencies };
}
