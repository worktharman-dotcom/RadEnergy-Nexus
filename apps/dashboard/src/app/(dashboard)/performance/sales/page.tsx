import { DataPeriodCaption } from "@/components/data-period-caption";
import { PageBody } from "@/components/page-body";
import { PageHeader } from "@/components/page-header";
import { SalesOverviewClient } from "@/components/performance/sales-overview-client";

export default function SalesOverviewPage() {
  return (
    <>
      <PageHeader
        title="Sales Overview"
        description="Shopify Admin orders (live when configured on the API) — unified metrics via /api/sales/overview."
      />
      <DataPeriodCaption />
      <PageBody>
        <SalesOverviewClient />
      </PageBody>
    </>
  );
}
