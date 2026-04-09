import { DashboardSection } from "@/components/dashboard-section";
import { DataPeriodCaption } from "@/components/data-period-caption";
import { PageBody } from "@/components/page-body";
import { PageHeader } from "@/components/page-header";
import { MOCK_OTHER_MARKETPLACES } from "@/lib/mocks/marketplaces";

export default function OtherMarketplacesPage() {
  return (
    <>
      <PageHeader
        title="Other Marketplaces"
        description="Secondary channels outside Amazon & Shopify — mock rollup."
      />
      <DataPeriodCaption />
      <PageBody>
        <DashboardSection title="Channels">
          <ul className="divide-y divide-slate-800/80">
            {MOCK_OTHER_MARKETPLACES.map((m) => (
              <li
                key={m.name}
                className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0"
              >
                <div>
                  <p className="font-medium text-white">{m.name}</p>
                  <p className="text-xs text-slate-500">{m.status}</p>
                </div>
                <div className="text-right text-sm text-slate-400">
                  <span>${m.revenue30dUsd.toLocaleString()} (30d)</span>
                  <span className="ml-3">{m.orders} orders</span>
                </div>
              </li>
            ))}
          </ul>
        </DashboardSection>
      </PageBody>
    </>
  );
}
