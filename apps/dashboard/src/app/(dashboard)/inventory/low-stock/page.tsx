import { DashboardSection } from "@/components/dashboard-section";
import { DataPeriodCaption } from "@/components/data-period-caption";
import { PageBody } from "@/components/page-body";
import { PageHeader } from "@/components/page-header";
import { MOCK_LOW_STOCK_ROWS } from "@/lib/mocks/inventory-workflow";

export default function LowStockPage() {
  return (
    <>
      <PageHeader
        title="Low Stock"
        description="SKUs under safety stock — mock list for replenishment triage."
      />
      <DataPeriodCaption />
      <PageBody>
        <DashboardSection title="Action queue">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="border-b border-slate-800 text-xs uppercase text-slate-500">
                <tr>
                  <th className="pb-3 pr-4 font-medium">SKU</th>
                  <th className="pb-3 pr-4 font-medium">Title</th>
                  <th className="pb-3 pr-4 font-medium">Sellable</th>
                  <th className="pb-3 font-medium">Days cover (est.)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {MOCK_LOW_STOCK_ROWS.map((row) => (
                  <tr key={row.sku}>
                    <td className="py-3 pr-4 font-mono text-xs text-sky-400">
                      {row.sku}
                    </td>
                    <td className="py-3 pr-4">{row.title}</td>
                    <td className="py-3 pr-4">{row.sellable}</td>
                    <td className="py-3">{row.daysCover}d</td>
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
