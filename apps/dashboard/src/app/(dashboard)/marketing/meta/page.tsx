import { DashboardSection } from "@/components/dashboard-section";
import { DataPeriodCaption } from "@/components/data-period-caption";
import { PageBody } from "@/components/page-body";
import { PageHeader } from "@/components/page-header";
import { MOCK_META_MARKETING } from "@/lib/mocks/marketing";

export default function MetaMarketingPage() {
  const m = MOCK_META_MARKETING;
  return (
    <>
      <PageHeader
        title="Meta Ads"
        description="Paid social funnel metrics — placeholder until Meta connector powers this view."
      />
      <DataPeriodCaption />
      <PageBody>
        <DashboardSection title="Performance (mock)">
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <dt className="text-xs uppercase text-slate-500">Spend</dt>
              <dd className="mt-1 text-xl font-semibold text-white">
                ${m.spendUsd.toLocaleString()}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-slate-500">ROAS</dt>
              <dd className="mt-1 text-xl font-semibold text-white">{m.roas}x</dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-slate-500">Purchases</dt>
              <dd className="mt-1 text-xl font-semibold text-white">{m.purchases}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-slate-500">CPM</dt>
              <dd className="mt-1 text-xl font-semibold text-white">
                ${m.cpm.toFixed(2)}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-slate-500">Reach (k)</dt>
              <dd className="mt-1 text-xl font-semibold text-white">{m.reachK}</dd>
            </div>
          </dl>
        </DashboardSection>
      </PageBody>
    </>
  );
}
