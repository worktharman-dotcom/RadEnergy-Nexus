import { DataPeriodCaption } from "@/components/data-period-caption";
import { PageBody } from "@/components/page-body";
import { PageHeader } from "@/components/page-header";
import { MOCK_ALERTS } from "@/lib/mock-alerts";

const severityClass = {
  info: "border-slate-700 bg-slate-900/60 text-slate-300",
  warning: "border-amber-900/50 bg-amber-950/30 text-amber-100/90",
  critical: "border-rose-900/50 bg-rose-950/30 text-rose-100/90",
} as const;

export default function AlertsPage() {
  return (
    <>
      <PageHeader
        title="Alerts"
        description="Cross-workflow signals — mock feed until rules engine is live."
      />
      <DataPeriodCaption />
      <PageBody>
        <ul className="space-y-3">
          {MOCK_ALERTS.map((a) => (
            <li
              key={a.id}
              className={`rounded-xl border p-4 ${severityClass[a.severity]}`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  {a.source}
                </span>
                <span className="rounded-full bg-black/20 px-2 py-0.5 text-[10px] uppercase">
                  {a.severity}
                </span>
              </div>
              <p className="mt-2 font-medium text-white">{a.title}</p>
              <p className="mt-1 text-sm text-slate-400">{a.detail}</p>
            </li>
          ))}
        </ul>
      </PageBody>
    </>
  );
}
