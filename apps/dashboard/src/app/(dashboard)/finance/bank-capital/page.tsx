import { PageBody } from "@/components/page-body";
import { PageHeader } from "@/components/page-header";
import { DataTable, EmptyState, SectionCard, StatusPill } from "@/components/ui";
import { MOCK_BANK_SUMMARY } from "@/lib/mocks/overview-operating";

export default function BankCapitalPage() {
  const b = MOCK_BANK_SUMMARY;
  return (
    <>
      <PageHeader
        dense
        title="Bank & Capital"
        description="Liquidity and capital structure — mock balances until bank link."
      />
      <PageBody dense>
        <SectionCard title="Accounts" dense>
          <DataTable
            dense
            columns={[
              { id: "name", header: "Account" },
              { id: "bal", header: "Balance", align: "right" },
              { id: "st", header: "", align: "right" },
            ]}
            rows={b.accounts.map((a) => ({
              name: a.name,
              bal: `$${a.balanceUsd.toLocaleString()}`,
              st: <StatusPill variant="success">Active</StatusPill>,
            }))}
          />
          <p className="mt-2 text-[10px] text-slate-600">
            As of {b.asOf}
          </p>
        </SectionCard>
        <div className="grid gap-2 sm:grid-cols-2">
          <SectionCard title="LOC available (mock)" dense>
            <p className="text-lg font-semibold text-white">$250,000</p>
            <p className="text-[11px] text-slate-500">Unused revolver capacity</p>
          </SectionCard>
          <SectionCard title="Covenants" dense>
            <StatusPill variant="neutral">Not configured</StatusPill>
          </SectionCard>
        </div>
        <EmptyState
          title="Capital planning"
          description="Add term debt, equity events, and covenant tracking when finance module is live."
        />
      </PageBody>
    </>
  );
}
