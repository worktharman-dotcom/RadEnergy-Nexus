import { DashboardSection } from "@/components/dashboard-section";
import { DataPeriodCaption } from "@/components/data-period-caption";
import { PageBody } from "@/components/page-body";
import { PageHeader } from "@/components/page-header";
import { MOCK_KLAVIYO_MARKETING } from "@/lib/mocks/marketing";

export default function KlaviyoMarketingPage() {
  const k = MOCK_KLAVIYO_MARKETING;
  return (
    <>
      <PageHeader
        title="Klaviyo"
        description="Email & SMS program health — mock normalized for marketing workflows."
      />
      <DataPeriodCaption />
      <PageBody>
        <DashboardSection title="Program snapshot">
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-xs uppercase text-slate-500">Active campaigns</dt>
              <dd className="mt-1 text-xl font-semibold text-white">
                {k.campaignsActive}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-slate-500">Email revenue (30d)</dt>
              <dd className="mt-1 text-xl font-semibold text-white">
                ${k.emailRevenue30dUsd.toLocaleString()}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-slate-500">Flow conversion</dt>
              <dd className="mt-1 text-xl font-semibold text-white">
                {k.flowConversionPct}%
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-slate-500">List growth (30d)</dt>
              <dd className="mt-1 text-xl font-semibold text-emerald-400">
                +{k.listGrowth30d}
              </dd>
            </div>
          </dl>
        </DashboardSection>
      </PageBody>
    </>
  );
}
