import { getShopifyAdminConfig } from "./env.js";

/** Raw subset from Shopify Admin REST `orders` resource */
interface ShopifyRestLineItem {
  quantity?: number;
}

interface ShopifyRestOrder {
  id: number;
  created_at: string;
  currency?: string;
  total_price?: string;
  line_items?: ShopifyRestLineItem[];
}

interface ShopifyOrdersJson {
  orders?: ShopifyRestOrder[];
}

function normalizeShopDomain(domain: string): string {
  const d = domain.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return d.includes(".") ? d : `${d}.myshopify.com`;
}

function parseNextPageUrl(linkHeader: string | null): string | null {
  if (!linkHeader) return null;
  const parts = linkHeader.split(",");
  for (const part of parts) {
    const m = part.match(/<([^>]+)>;\s*rel="next"/);
    if (m?.[1]) return m[1];
  }
  return null;
}

export interface FetchShopifyOrdersOptions {
  /** Defaults to env-based config */
  shopDomain?: string;
  accessToken?: string;
  apiVersion?: string;
  /** ISO 8601 */
  createdAtMin: string;
  createdAtMax?: string;
  /** Max REST pages (250 orders each) */
  maxPages?: number;
}

/**
 * Fetches orders from Shopify Admin REST API (server-side only).
 */
export async function fetchShopifyOrdersRaw(
  options: FetchShopifyOrdersOptions,
): Promise<ShopifyRestOrder[]> {
  const env = getShopifyAdminConfig();
  const shopDomain = normalizeShopDomain(
    options.shopDomain ?? env?.shopDomain ?? "",
  );
  const accessToken = options.accessToken ?? env?.accessToken;
  const apiVersion = options.apiVersion ?? env?.apiVersion ?? "2024-10";
  if (!shopDomain || !accessToken) {
    throw new Error("Shopify Admin API is not configured (missing shop or token)");
  }

  const maxPages = options.maxPages ?? 10;
  const params = new URLSearchParams({
    status: "any",
    limit: "250",
    created_at_min: options.createdAtMin,
  });
  if (options.createdAtMax) {
    params.set("created_at_max", options.createdAtMax);
  }

  let url: string | null =
    `https://${shopDomain}/admin/api/${apiVersion}/orders.json?${params.toString()}`;
  const all: ShopifyRestOrder[] = [];
  let pages = 0;

  while (url && pages < maxPages) {
    const res = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Access-Token": accessToken,
      },
    });
    if (!res.ok) {
      await res.text().catch(() => undefined);
      throw new Error(`Shopify orders request failed (HTTP ${res.status})`);
    }
    const body = (await res.json()) as ShopifyOrdersJson;
    const batch = body.orders ?? [];
    all.push(...batch);
    pages += 1;
    url = parseNextPageUrl(res.headers.get("link"));
  }

  return all;
}

export type { ShopifyRestOrder };
