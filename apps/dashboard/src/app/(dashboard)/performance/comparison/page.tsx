import { DashboardSection } from "@/components/dashboard-section";
import { DataPeriodCaption } from "@/components/data-period-caption";
import { PageBody } from "@/components/page-body";
import { PageHeader } from "@/components/page-header";
import { MOCK_DATE_COMPARISON } from "@/lib/mocks/performance";

export default function DateComparisonPage() {
  const { current, prior } = MOCK_DATE_COMPARISON;
  const revDelta =
    ((current.revenueUsd - prior.revenueUsd) / prior.revenueUsd) * 100;
  const ordDelta =
    ((current.orders - prior.orders) / prior.orders) * 100;

  return (
    <>
      <PageHeader
        title="Date Comparison"
        description="Selected global range vs a mock prior window — wire to real comparisons later."
      />
      <DataPeriodCaption />
      <PageBody>
        <DashboardSection title="Period vs period">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-lg border border-slate-800/80 bg-slate-950/50 p-4">
              <p className="text-xs uppercase text-sky-400">{current.label}</p>
              <p className="mt-2 text-2xl font-semibold text-white">
                ${current.revenueUsd.toLocaleString()}
              </p>
              <p className="text-sm text-slate-500">{current.orders} orders</p>
            </div>
            <div className="rounded-lg border border-slate-800/80 bg-slate-950/50 p-4">
              <p className="text-xs uppercase text-slate-500">{prior.label}</p>
              <p className="mt-2 text-2xl font-semibold text-slate-300">
                ${prior.revenueUsd.toLocaleString()}
              </p>
              <p className="text-sm text-slate-500">{prior.orders} orders</p>
            </div>
          </div>
          <p className="mt-4 text-sm text-slate-400">
            Delta: revenue{" "}
            <span className={revDelta >= 0 ? "text-emerald-400" : "text-rose-400"}>
              {revDelta >= 0 ? "+" : ""}
              {revDelta.toFixed(1)}%
            </span>
            , orders{" "}
            <span className={ordDelta >= 0 ? "text-emerald-400" : "text-rose-400"}>
              {ordDelta >= 0 ? "+" : ""}
              {ordDelta.toFixed(1)}%
            </span>
          </p>
        </DashboardSection>
      </PageBody>
    </>
  );
}
