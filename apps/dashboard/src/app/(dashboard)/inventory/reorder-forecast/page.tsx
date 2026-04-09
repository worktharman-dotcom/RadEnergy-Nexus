import { DashboardSection } from "@/components/dashboard-section";
import { DataPeriodCaption } from "@/components/data-period-caption";
import { PageBody } from "@/components/page-body";
import { PageHeader } from "@/components/page-header";
import { MOCK_REORDER_FORECAST_90D } from "@/lib/mocks/inventory-workflow";

export default function ReorderForecastPage() {
  return (
    <>
      <PageHeader
        title="Reorder Forecast"
        description="90-day demand-style buckets and suggested order quantities — placeholder until forecasting service lands."
      />
      <DataPeriodCaption />
      <PageBody>
        <DashboardSection title="90-day outlook (mock)">
          <p className="text-sm text-slate-400">
            Normalized mock buckets. TODO: ingest velocity, seasonality, lead times,
            and MOQs from Amazon MCF + supplier data.
          </p>
          <ul className="mt-4 space-y-3">
            {MOCK_REORDER_FORECAST_90D.map((row) => (
              <li
                key={row.week}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800/80 bg-slate-950/40 px-4 py-3"
              >
                <span className="font-medium text-white">{row.week}</span>
                <span className="text-slate-300">
                  Suggested order:{" "}
                  <span className="font-semibold text-white">
                    {row.suggestedUnits} units
                  </span>
                </span>
                <span className="text-xs uppercase text-slate-500">
                  Confidence: {row.confidence}
                </span>
              </li>
            ))}
          </ul>
        </DashboardSection>
      </PageBody>
    </>
  );
}
