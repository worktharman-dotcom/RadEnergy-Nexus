import { PageBody } from "@/components/page-body";
import { PageHeader } from "@/components/page-header";
import { DataTable, EmptyState, SectionCard, StatusPill } from "@/components/ui";

const MOCK_SHIPMENTS = [
  { ref: "ASN-MCF-14", origin: "Shenzhen", eta: "2026-04-14", units: "840", st: "In transit" },
  { ref: "PO-2398-L1", origin: "Dallas", eta: "2026-04-11", units: "120", st: "Arrived" },
];

export default function InboundShipmentsPage() {
  return (
    <>
      <PageHeader
        dense
        title="Inbound Shipments"
        description="ASNs, containers, and MCF inbound — mock logistics console."
      />
      <PageBody dense>
        <SectionCard title="In flight" dense>
          <DataTable
            dense
            columns={[
              { id: "ref", header: "Reference" },
              { id: "origin", header: "Origin" },
              { id: "eta", header: "ETA", align: "right" },
              { id: "units", header: "Units", align: "right" },
              { id: "st", header: "Status" },
            ]}
            rows={MOCK_SHIPMENTS.map((s) => ({
              ref: <span className="font-mono text-[11px] text-sky-400/90">{s.ref}</span>,
              origin: s.origin,
              eta: s.eta,
              units: s.units,
              st: (
                <StatusPill
                  variant={s.st === "Arrived" ? "success" : "warning"}
                >
                  {s.st}
                </StatusPill>
              ),
            }))}
          />
        </SectionCard>
        <EmptyState
          title="Carrier & 3PL webhooks"
          description="Hook FreightPOP / Flexport / Amazon inbound APIs for live milestones."
        />
      </PageBody>
    </>
  );
}
