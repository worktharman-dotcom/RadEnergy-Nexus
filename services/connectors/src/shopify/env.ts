import type { ShopifyRequiredEnvVar } from "@radenergy/shared-types";

function trim(s: string | undefined): string | undefined {
  const t = s?.trim();
  return t && t.length > 0 ? t : undefined;
}

export function getShopifyMissingEnvVars(): ShopifyRequiredEnvVar[] {
  const missing: ShopifyRequiredEnvVar[] = [];
  if (!trim(process.env.SHOPIFY_SHOP_DOMAIN)) {
    missing.push("SHOPIFY_SHOP_DOMAIN");
  }
  if (!trim(process.env.SHOPIFY_ADMIN_ACCESS_TOKEN)) {
    missing.push("SHOPIFY_ADMIN_ACCESS_TOKEN");
  }
  return missing;
}

export function getShopifyAdminConfig(): {
  shopDomain: string;
  accessToken: string;
  apiVersion: string;
} | null {
  const shopDomain = trim(process.env.SHOPIFY_SHOP_DOMAIN);
  const accessToken = trim(process.env.SHOPIFY_ADMIN_ACCESS_TOKEN);
  if (!shopDomain || !accessToken) return null;
  const apiVersion = trim(process.env.SHOPIFY_API_VERSION) ?? "2024-10";
  return { shopDomain, accessToken, apiVersion };
}

export function isShopifyConfigured(): boolean {
  return getShopifyAdminConfig() !== null;
}
