import { DashboardSection } from "@/components/dashboard-section";
import { DataPeriodCaption } from "@/components/data-period-caption";
import { PageBody } from "@/components/page-body";
import { PageHeader } from "@/components/page-header";
import { MOCK_CHANNEL_PERFORMANCE } from "@/lib/mocks/performance";

export default function ChannelPerformancePage() {
  return (
    <>
      <PageHeader
        title="Channel Performance"
        description="Compare channel contribution and growth vs prior mock period."
      />
      <DataPeriodCaption />
      <PageBody>
        <DashboardSection title="By channel">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="border-b border-slate-800 text-xs uppercase text-slate-500">
                <tr>
                  <th className="pb-3 pr-4 font-medium">Channel</th>
                  <th className="pb-3 pr-4 font-medium">Revenue</th>
                  <th className="pb-3 pr-4 font-medium">Orders</th>
                  <th className="pb-3 font-medium">Growth vs prior</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {MOCK_CHANNEL_PERFORMANCE.map((row) => (
                  <tr key={row.channel}>
                    <td className="py-3 pr-4 font-medium text-white">
                      {row.channel}
                    </td>
                    <td className="py-3 pr-4">
                      ${row.revenueUsd.toLocaleString()}
                    </td>
                    <td className="py-3 pr-4">{row.orders}</td>
                    <td className="py-3 text-emerald-400">
                      +{(row.growthVsPrior * 100).toFixed(0)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DashboardSection>
      </PageBody>
    </>
  );
}
