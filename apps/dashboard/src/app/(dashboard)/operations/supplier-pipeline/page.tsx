import { PageBody } from "@/components/page-body";
import { PageHeader } from "@/components/page-header";
import { DataTable, EmptyState, SectionCard, StatusPill } from "@/components/ui";

const MOCK_SUPPLIERS = [
  { name: "RadSupply Co.", stage: "Onboarding", leadTime: "28d", score: "A" },
  { name: "Component LLC", stage: "Active", leadTime: "14d", score: "B+" },
  { name: "Asia Tooling", stage: "Quote", leadTime: "45d", score: "—" },
];

export default function SupplierPipelinePage() {
  return (
    <>
      <PageHeader
        dense
        title="Supplier Pipeline"
        description="New vendors, quotes, and performance tiers — mock CRM-style board."
      />
      <PageBody dense>
        <SectionCard title="Pipeline" dense>
          <DataTable
            dense
            columns={[
              { id: "name", header: "Supplier" },
              { id: "stage", header: "Stage" },
              { id: "lead", header: "Lead time", align: "right" },
              { id: "score", header: "Score", align: "right" },
            ]}
            rows={MOCK_SUPPLIERS.map((s) => ({
              name: s.name,
              stage: <StatusPill variant="info">{s.stage}</StatusPill>,
              lead: s.leadTime,
              score: s.score,
            }))}
          />
        </SectionCard>
        <EmptyState
          title="No live supplier API"
          description="Placeholder for NetSuite / ERP vendor master and qualification workflow."
        />
      </PageBody>
    </>
  );
}
