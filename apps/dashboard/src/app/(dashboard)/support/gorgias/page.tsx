import { DashboardSection } from "@/components/dashboard-section";
import { DataPeriodCaption } from "@/components/data-period-caption";
import { PageBody } from "@/components/page-body";
import { PageHeader } from "@/components/page-header";
import { MOCK_GORGIAS_SUPPORT } from "@/lib/mocks/support";

export default function GorgiasSupportPage() {
  const g = MOCK_GORGIAS_SUPPORT;
  return (
    <>
      <PageHeader
        title="Gorgias"
        description="Support load and quality — mock normalized for CX workflows."
      />
      <DataPeriodCaption />
      <PageBody>
        <DashboardSection title="Support snapshot">
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <dt className="text-xs uppercase text-slate-500">Open tickets</dt>
              <dd className="mt-1 text-xl font-semibold text-white">{g.openTickets}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-slate-500">Resolved (24h)</dt>
              <dd className="mt-1 text-xl font-semibold text-emerald-400">
                {g.resolved24h}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-slate-500">Avg first response</dt>
              <dd className="mt-1 text-xl font-semibold text-white">
                {g.avgFirstResponseMin} min
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-slate-500">CSAT</dt>
              <dd className="mt-1 text-xl font-semibold text-white">{g.csat} / 5</dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-slate-500">Top reason</dt>
              <dd className="mt-1 text-sm font-medium text-amber-200">{g.topReason}</dd>
            </div>
          </dl>
        </DashboardSection>
      </PageBody>
    </>
  );
}
