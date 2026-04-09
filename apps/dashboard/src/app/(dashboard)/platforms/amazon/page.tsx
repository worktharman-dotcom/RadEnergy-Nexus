import { DashboardSection } from "@/components/dashboard-section";
import { DataPeriodCaption } from "@/components/data-period-caption";
import { PageBody } from "@/components/page-body";
import { PageHeader } from "@/components/page-header";
import {
  MOCK_AMAZON_INVENTORY,
  MOCK_AMAZON_MCF,
  MOCK_AMAZON_SALES,
} from "@/lib/mock-amazon";

export default function PlatformAmazonPage() {
  return (
    <>
      <PageHeader
        title="Amazon"
        description="Platform drill-down — inventory, MCF, and sales (mock)."
      />
      <DataPeriodCaption />
      <PageBody>
        <DashboardSection title="Inventory snapshot">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="border-b border-slate-800 text-xs uppercase text-slate-500">
                <tr>
                  <th className="pb-3 pr-4 font-medium">SKU</th>
                  <th className="pb-3 pr-4 font-medium">Title</th>
                  <th className="pb-3 pr-4 font-medium">FBA</th>
                  <th className="pb-3 font-medium">Reserved</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {MOCK_AMAZON_INVENTORY.map((row) => (
                  <tr key={row.sku}>
                    <td className="py-3 pr-4 font-mono text-xs text-sky-400">
                      {row.sku}
                    </td>
                    <td className="py-3 pr-4">{row.title}</td>
                    <td className="py-3 pr-4">{row.fba}</td>
                    <td className="py-3">{row.reserved}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DashboardSection>
        <DashboardSection title="MCF">
          <p className="text-sm text-slate-400">
            Inbound: {MOCK_AMAZON_MCF.inboundShipments} shipments ·{" "}
            {MOCK_AMAZON_MCF.unitsInTransit} units in transit · avg{" "}
            {MOCK_AMAZON_MCF.avgFulfillmentDays}d fulfillment (mock)
          </p>
        </DashboardSection>
        <DashboardSection title="Sales">
          <p className="text-sm text-slate-400">
            {MOCK_AMAZON_SALES.orders7d} orders · $
            {MOCK_AMAZON_SALES.revenue7dUsd.toLocaleString()} revenue (7d) ·{" "}
            {(MOCK_AMAZON_SALES.buyBoxWinRate * 100).toFixed(0)}% buy box (mock)
          </p>
        </DashboardSection>
      </PageBody>
    </>
  );
}
