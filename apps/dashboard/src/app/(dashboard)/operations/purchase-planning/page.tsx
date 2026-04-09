import { PageBody } from "@/components/page-body";
import { PageHeader } from "@/components/page-header";
import { DataTable, EmptyState, SectionCard, StatusPill } from "@/components/ui";
import { MOCK_PURCHASE_PLANNING_SUMMARY } from "@/lib/mocks/overview-operating";

const MOCK_PO_PIPELINE = [
  { id: "PO-2401", vendor: "RadSupply", status: "Awaiting approval", value: "$12.4k" },
  { id: "PO-2399", vendor: "MCF Inbound", status: "Released", value: "$8.2k" },
];

export default function PurchasePlanningPage() {
  const p = MOCK_PURCHASE_PLANNING_SUMMARY;
  return (
    <>
      <PageHeader
        dense
        title="Purchase Planning"
        description="PO pipeline, reorder signals, and buy recommendations — mock."
      />
      <PageBody dense>
        <div className="grid gap-2 sm:grid-cols-4">
          <SectionCard dense title="Open POs">
            <p className="text-xl font-semibold text-white">{p.openPurchaseOrders}</p>
          </SectionCard>
          <SectionCard dense title="Pending lines">
            <p className="text-xl font-semibold text-white">{p.linesAwaitingSupplier}</p>
          </SectionCard>
          <SectionCard dense title="Critical ETA">
            <p className="text-xl font-semibold text-amber-200">{p.nextCriticalEta}</p>
          </SectionCard>
          <SectionCard dense title="Suggested buy">
            <p className="text-xl font-semibold text-white">
              ${p.suggestedBuyUsd.toLocaleString()}
            </p>
          </SectionCard>
        </div>
        <SectionCard title="Pipeline" dense>
          <DataTable
            dense
            columns={[
              { id: "id", header: "PO" },
              { id: "vendor", header: "Vendor" },
              { id: "status", header: "Status" },
              { id: "value", header: "Value", align: "right" },
            ]}
            rows={MOCK_PO_PIPELINE.map((r) => ({
              id: <span className="font-mono text-sky-400/90">{r.id}</span>,
              vendor: r.vendor,
              status: <StatusPill variant="warning">{r.status}</StatusPill>,
              value: r.value,
            }))}
          />
        </SectionCard>
        <EmptyState
          title="MRP / forecast integration"
          description="Connect reorder forecasts and supplier catalogs to automate suggested orders."
        />
      </PageBody>
    </>
  );
}
