import { PageBody } from "@/components/page-body";
import { PageHeader } from "@/components/page-header";
import { DataTable, EmptyState, MetricDelta, SectionCard, StatusPill } from "@/components/ui";

const MOCK_CASH_ROWS = [
  { week: "Apr 1–7", inflow: "$412k", outflow: "$398k", net: "+$14k" },
  { week: "Mar 25–31", inflow: "$401k", outflow: "$405k", net: "−$4k" },
];

export default function CashFlowPage() {
  return (
    <>
      <PageHeader
        dense
        title="Cash Flow"
        description="Settlement-driven inflows vs. payroll, ads, and COGS outflows — mock."
      />
      <PageBody dense>
        <div className="grid gap-2 lg:grid-cols-3">
          <SectionCard title="Net cash (13w mock)" dense>
            <p className="text-2xl font-semibold tabular-nums text-white">
              +$186k
            </p>
            <div className="mt-1">
              <MetricDelta value="+6.2%" direction="up" label="vs prior" subtle />
            </div>
          </SectionCard>
          <SectionCard title="Timing" dense>
            <p className="text-[11px] text-slate-400">
              Amazon 14d reserve · Shopify 2d payout · Payroll biweekly (mock).
            </p>
          </SectionCard>
          <SectionCard title="Status" dense>
            <StatusPill variant="success">Within policy</StatusPill>
          </SectionCard>
        </div>
        <SectionCard title="Weekly bridge (mock)" dense>
          <DataTable
            dense
            columns={[
              { id: "week", header: "Week" },
              { id: "inflow", header: "Inflow", align: "right" },
              { id: "outflow", header: "Outflow", align: "right" },
              { id: "net", header: "Net", align: "right" },
            ]}
            rows={MOCK_CASH_ROWS.map((r) => ({
              week: r.week,
              inflow: r.inflow,
              outflow: r.outflow,
              net: (
                <span
                  className={
                    r.net.startsWith("+")
                      ? "text-emerald-400"
                      : "text-rose-400"
                  }
                >
                  {r.net}
                </span>
              ),
            }))}
          />
        </SectionCard>
        <EmptyState
          title="Live treasury feed not connected"
          description="Wire bank + marketplace settlement APIs to replace this mock."
        />
      </PageBody>
    </>
  );
}
