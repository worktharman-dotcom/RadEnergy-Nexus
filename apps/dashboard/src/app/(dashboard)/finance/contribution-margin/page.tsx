import { DashboardSection } from "@/components/dashboard-section";
import { DataPeriodCaption } from "@/components/data-period-caption";
import { PageBody } from "@/components/page-body";
import { PageHeader } from "@/components/page-header";
import { MOCK_CONTRIBUTION_MARGIN_DETAIL } from "@/lib/mocks/finance";

export default function ContributionMarginPage() {
  const m = MOCK_CONTRIBUTION_MARGIN_DETAIL;
  return (
    <>
      <PageHeader
        title="Contribution Margin"
        description="Variable profit after channel-variable costs — mock breakdown."
      />
      <DataPeriodCaption />
      <PageBody>
        <DashboardSection title="Summary">
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-xs uppercase text-slate-500">Revenue</dt>
              <dd className="mt-1 text-xl font-semibold text-white">
                ${m.revenueUsd.toLocaleString()}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-slate-500">Variable costs</dt>
              <dd className="mt-1 text-xl font-semibold text-rose-200/90">
                ${m.variableCostsUsd.toLocaleString()}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-slate-500">Contribution $</dt>
              <dd className="mt-1 text-xl font-semibold text-emerald-400">
                ${m.contributionUsd.toLocaleString()}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-slate-500">CM %</dt>
              <dd className="mt-1 text-xl font-semibold text-white">
                {(m.cmPct * 100).toFixed(1)}%
              </dd>
            </div>
          </dl>
        </DashboardSection>
        <DashboardSection title="By channel (mock)">
          <ul className="space-y-2">
            {m.byChannel.map((c) => (
              <li
                key={c.channel}
                className="flex justify-between rounded-lg bg-slate-950/50 px-3 py-2 text-sm"
              >
                <span className="text-slate-300">{c.channel}</span>
                <span className="font-medium text-white">
                  {(c.cmPct * 100).toFixed(0)}% CM
                </span>
              </li>
            ))}
          </ul>
        </DashboardSection>
      </PageBody>
    </>
  );
}
