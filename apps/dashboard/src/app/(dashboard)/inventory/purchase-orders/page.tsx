import { DashboardSection } from "@/components/dashboard-section";
import { DataPeriodCaption } from "@/components/data-period-caption";
import { PageBody } from "@/components/page-body";
import { PageHeader } from "@/components/page-header";
import { MOCK_PURCHASE_ORDERS } from "@/lib/mocks/inventory-workflow";

export default function PurchaseOrdersPage() {
  return (
    <>
      <PageHeader
        title="Purchase Orders"
        description="Open and recent POs — mock normalized for buying workflows."
      />
      <DataPeriodCaption />
      <PageBody>
        <DashboardSection title="Purchase orders">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="border-b border-slate-800 text-xs uppercase text-slate-500">
                <tr>
                  <th className="pb-3 pr-4 font-medium">PO</th>
                  <th className="pb-3 pr-4 font-medium">Vendor</th>
                  <th className="pb-3 pr-4 font-medium">Status</th>
                  <th className="pb-3 pr-4 font-medium">ETA</th>
                  <th className="pb-3 font-medium">Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {MOCK_PURCHASE_ORDERS.map((po) => (
                  <tr key={po.id}>
                    <td className="py-3 pr-4 font-mono text-xs text-sky-400">
                      {po.id}
                    </td>
                    <td className="py-3 pr-4">{po.vendor}</td>
                    <td className="py-3 pr-4">{po.status}</td>
                    <td className="py-3 pr-4 text-slate-500">{po.eta}</td>
                    <td className="py-3">${po.valueUsd.toLocaleString()}</td>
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
