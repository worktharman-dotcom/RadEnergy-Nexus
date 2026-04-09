import { DataPeriodCaption } from "@/components/data-period-caption";
import { PageBody } from "@/components/page-body";
import { PageHeader } from "@/components/page-header";
import { ShopifyPlatformMetrics } from "@/components/platforms/shopify-platform-metrics";

export default function PlatformShopifyPage() {
  return (
    <>
      <PageHeader
        title="Shopify"
        description="DTC storefront metrics from Shopify Admin API (orders in the selected window) — proxied via apps/api."
      />
      <DataPeriodCaption />
      <PageBody>
        <ShopifyPlatformMetrics />
      </PageBody>
    </>
  );
}
