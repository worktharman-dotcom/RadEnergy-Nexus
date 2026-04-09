import { DashboardSection } from "@/components/dashboard-section";
import { DataPeriodCaption } from "@/components/data-period-caption";
import { PageBody } from "@/components/page-body";
import { PageHeader } from "@/components/page-header";
import { MOCK_INVENTORY_HEALTH } from "@/lib/mocks/inventory-workflow";

export default function InventoryHealthPage() {
  const h = MOCK_INVENTORY_HEALTH;
  return (
    <>
      <PageHeader
        title="Inventory Health"
        description="Stock coverage, overstock, and at-risk SKUs — mock normalized snapshot."
      />
      <DataPeriodCaption />
      <PageBody>
        <DashboardSection title="Health snapshot">
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <dt className="text-xs uppercase text-slate-500">Health score</dt>
              <dd className="mt-1 text-3xl font-semibold text-sky-400">
                {h.healthScore}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-slate-500">In-stock rate</dt>
              <dd className="mt-1 text-2xl font-semibold text-white">
                {(h.inStockRate * 100).toFixed(0)}%
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-slate-500">SKUs tracked</dt>
              <dd className="mt-1 text-2xl font-semibold text-white">
                {h.skusTracked}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-slate-500">Overstock SKUs</dt>
              <dd className="mt-1 text-2xl font-semibold text-amber-200">
                {h.overstockSkus}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-slate-500">At-risk SKUs</dt>
              <dd className="mt-1 text-2xl font-semibold text-rose-200">
                {h.atRiskSkus}
              </dd>
            </div>
          </dl>
        </DashboardSection>
      </PageBody>
    </>
  );
}
