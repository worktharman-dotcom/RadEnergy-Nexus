import { DashboardSection } from "@/components/dashboard-section";
import { DataPeriodCaption } from "@/components/data-period-caption";
import { PageBody } from "@/components/page-body";
import { PageHeader } from "@/components/page-header";
import { MOCK_AD_EFFICIENCY } from "@/lib/mocks/finance";

export default function AdEfficiencyPage() {
  const a = MOCK_AD_EFFICIENCY;
  return (
    <>
      <PageHeader
        title="Ad Efficiency"
        description="Spend vs attributed revenue — MER / ROAS style view (mock)."
      />
      <DataPeriodCaption />
      <PageBody>
        <DashboardSection title="Efficiency snapshot">
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <dt className="text-xs uppercase text-slate-500">Ad spend</dt>
              <dd className="mt-1 text-xl font-semibold text-white">
                ${a.adSpendUsd.toLocaleString()}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-slate-500">Attributed revenue</dt>
              <dd className="mt-1 text-xl font-semibold text-white">
                ${a.attributedRevenueUsd.toLocaleString()}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-slate-500">ROAS</dt>
              <dd className="mt-1 text-xl font-semibold text-sky-400">
                {a.roas.toFixed(2)}x
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-slate-500">MER</dt>
              <dd className="mt-1 text-xl font-semibold text-white">
                {a.mer.toFixed(3)}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-slate-500">% of revenue</dt>
              <dd className="mt-1 text-xl font-semibold text-white">
                {(a.pctOfRevenue * 100).toFixed(1)}%
              </dd>
            </div>
          </dl>
        </DashboardSection>
      </PageBody>
    </>
  );
}
