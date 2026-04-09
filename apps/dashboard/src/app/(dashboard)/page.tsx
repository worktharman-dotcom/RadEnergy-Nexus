import { DataPeriodCaption } from "@/components/data-period-caption";
import { KpiCard } from "@/components/kpi-card";
import { PageHeader } from "@/components/page-header";
import {
  DataTable,
  MetricDelta,
  SectionCard,
  StatusPill,
} from "@/components/ui";
import { MOCK_KPI_CARDS } from "@/lib/mock-kpis";
import {
  MOCK_ALERT_SUMMARY,
  MOCK_ANALYTICS_MIX,
  MOCK_ANALYTICS_PULSE,
  MOCK_BANK_SUMMARY,
  MOCK_BOTTOM_LOW_STOCK,
  MOCK_BOTTOM_TASKS,
  MOCK_KPI_DELTAS,
  MOCK_PURCHASE_PLANNING_SUMMARY,
  MOCK_WORKING_CAPITAL,
} from "@/lib/mocks/overview-operating";
import Link from "next/link";

export default function OverviewPage() {
  const wc = MOCK_WORKING_CAPITAL;
  const bank = MOCK_BANK_SUMMARY;
  const pp = MOCK_PURCHASE_PLANNING_SUMMARY;
  const al = MOCK_ALERT_SUMMARY;

  return (
    <div className="space-y-3">
      <PageHeader
        dense
        title="Overview"
        description="Operating snapshot — liquidity, procurement, risk, and channel performance (mock)."
      />
      <DataPeriodCaption />

      {/* Alerts summary strip */}
      <div className="flex flex-col gap-2 rounded-lg border border-slate-800/90 bg-slate-900/40 px-3 py-2 ring-1 ring-white/[0.03] sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
            Alerts
          </span>
          <StatusPill variant="danger">{al.critical} critical</StatusPill>
          <StatusPill variant="warning">{al.warning} warning</StatusPill>
          <StatusPill variant="info">{al.info} info</StatusPill>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-1 sm:mx-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-end">
          {al.latest.map((a) => (
            <span
              key={a.id}
              className="truncate text-[11px] text-slate-400 sm:max-w-[200px]"
              title={a.label}
            >
              <span
                className={
                  a.severity === "critical"
                    ? "text-rose-300/90"
                    : "text-amber-200/80"
                }
              >
                •
              </span>{" "}
              {a.label}
            </span>
          ))}
        </div>
        <Link
          href="/alerts"
          className="shrink-0 text-[11px] font-medium text-sky-400 hover:text-sky-300"
        >
          Open queue →
        </Link>
      </div>

      {/* Top KPI row */}
      <section aria-label="Key metrics">
        <h2 className="sr-only">Key performance indicators</h2>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {MOCK_KPI_CARDS.map((kpi, i) => (
            <KpiCard
              key={kpi.label}
              label={kpi.label}
              value={kpi.value}
              hint={kpi.hint}
              compact
              footer={
                <MetricDelta
                  subtle
                  value={MOCK_KPI_DELTAS[i]?.value ?? "—"}
                  direction={MOCK_KPI_DELTAS[i]?.direction ?? "flat"}
                  label={MOCK_KPI_DELTAS[i]?.label}
                />
              }
            />
          ))}
        </div>
      </section>

      {/* Middle analytics row */}
      <section aria-label="Analytics" className="grid gap-2 lg:grid-cols-3">
        <SectionCard title="Revenue mix" dense>
          <ul className="space-y-2">
            {MOCK_ANALYTICS_MIX.map((row) => (
              <li key={row.channel}>
                <div className="mb-0.5 flex justify-between text-[11px] text-slate-400">
                  <span>{row.channel}</span>
                  <span className="tabular-nums text-slate-300">
                    ${(row.revenueUsd / 1000).toFixed(1)}k
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-sky-500/80"
                    style={{ width: `${Math.round(row.pct * 100)}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard title="Ops pulse" dense>
          <dl className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-md bg-slate-950/50 px-2 py-2">
              <dt className="text-[10px] uppercase text-slate-500">SLA hit</dt>
              <dd className="mt-0.5 text-sm font-semibold text-emerald-300">
                {(MOCK_ANALYTICS_PULSE.fulfillmentSlaHitPct * 100).toFixed(0)}%
              </dd>
            </div>
            <div className="rounded-md bg-slate-950/50 px-2 py-2">
              <dt className="text-[10px] uppercase text-slate-500">Chargeback</dt>
              <dd className="mt-0.5 text-sm font-semibold text-slate-200">
                {(MOCK_ANALYTICS_PULSE.chargebackRate * 100).toFixed(2)}%
              </dd>
            </div>
            <div className="rounded-md bg-slate-950/50 px-2 py-2">
              <dt className="text-[10px] uppercase text-slate-500">Refund</dt>
              <dd className="mt-0.5 text-sm font-semibold text-slate-200">
                {(MOCK_ANALYTICS_PULSE.refundRate * 100).toFixed(1)}%
              </dd>
            </div>
          </dl>
        </SectionCard>

        <SectionCard
          title="Liquidity bridge"
          dense
          action={
            <Link
              href="/finance/cash-flow"
              className="text-sky-400 hover:text-sky-300"
            >
              Cash flow →
            </Link>
          }
        >
          <p className="text-[11px] leading-snug text-slate-400">
            Mock bridge: inflows from Amazon / Shopify settlement cycles vs. payroll
            + ad spend. Wire to live treasury when bank connector is on.
          </p>
          <div className="mt-2 flex justify-between text-[11px]">
            <span className="text-slate-500">Est. 13d cash runway</span>
            <MetricDelta value="+2.1d" direction="up" label="vs last mo" subtle />
          </div>
        </SectionCard>
      </section>

      {/* Summary cards: working capital, bank, purchase planning */}
      <section
        aria-label="Capital and procurement"
        className="grid gap-2 lg:grid-cols-3"
      >
        <SectionCard title="Working capital" dense emphasis>
          <p className="text-[10px] uppercase text-slate-500">Net working capital</p>
          <p className="text-xl font-semibold tabular-nums text-white">
            ${wc.netWorkingCapitalUsd.toLocaleString()}
          </p>
          <div className="mt-1">
            <MetricDelta
              value={`+${(wc.nwcDeltaPct * 100).toFixed(1)}%`}
              direction="up"
              label="QoQ"
              subtle
            />
          </div>
          <dl className="mt-3 grid grid-cols-3 gap-2 border-t border-slate-800/60 pt-2 text-[11px]">
            <div>
              <dt className="text-slate-500">AR</dt>
              <dd className="font-medium text-slate-200">
                ${(wc.arUsd / 1000).toFixed(0)}k
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">AP</dt>
              <dd className="font-medium text-slate-200">
                ${(wc.apUsd / 1000).toFixed(0)}k
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Inv.</dt>
              <dd className="font-medium text-slate-200">
                ${(wc.inventoryUsd / 1000).toFixed(0)}k
              </dd>
            </div>
          </dl>
        </SectionCard>

        <SectionCard
          title="Bank & liquidity"
          dense
          action={
            <Link
              href="/finance/bank-capital"
              className="text-sky-400 hover:text-sky-300"
            >
              Detail →
            </Link>
          }
        >
          <p className="text-[10px] uppercase text-slate-500">Total liquid</p>
          <p className="text-xl font-semibold tabular-nums text-white">
            ${bank.totalLiquidUsd.toLocaleString()}
          </p>
          <ul className="mt-2 space-y-1.5 border-t border-slate-800/60 pt-2">
            {bank.accounts.map((a) => (
              <li
                key={a.id}
                className="flex justify-between gap-2 text-[11px] text-slate-400"
              >
                <span className="min-w-0 truncate">{a.name}</span>
                <span className="shrink-0 tabular-nums text-slate-200">
                  ${a.balanceUsd.toLocaleString()}
                </span>
              </li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard
          title="Purchase planning"
          dense
          action={
            <Link
              href="/operations/purchase-planning"
              className="text-sky-400 hover:text-sky-300"
            >
              Planner →
            </Link>
          }
        >
          <dl className="grid grid-cols-2 gap-x-2 gap-y-2 text-[11px]">
            <div>
              <dt className="text-slate-500">Open POs</dt>
              <dd className="text-sm font-semibold text-white">
                {pp.openPurchaseOrders}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Lines pending</dt>
              <dd className="text-sm font-semibold text-white">
                {pp.linesAwaitingSupplier}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Next critical ETA</dt>
              <dd className="text-sm font-semibold text-amber-200/90">
                {pp.nextCriticalEta}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Suggested buy</dt>
              <dd className="text-sm font-semibold text-white">
                ${pp.suggestedBuyUsd.toLocaleString()}
              </dd>
            </div>
          </dl>
          <p className="mt-2 border-t border-slate-800/60 pt-2 text-[10px] text-slate-500">
            {pp.skusBelowReorder} SKUs below reorder point (mock)
          </p>
        </SectionCard>
      </section>

      {/* Bottom: actions + tables */}
      <section
        aria-label="Actions and inventory"
        className="grid gap-2 lg:grid-cols-2"
      >
        <SectionCard
          title="Action queue"
          dense
          action={
            <Link href="/alerts" className="text-sky-400 hover:text-sky-300">
              All →
            </Link>
          }
        >
          <DataTable
            dense
            columns={[
              { id: "task", header: "Task" },
              { id: "owner", header: "Owner" },
              { id: "due", header: "Due", align: "right" },
            ]}
            rows={MOCK_BOTTOM_TASKS.map((t) => ({
              task: <span className="text-slate-200">{t.task}</span>,
              owner: <StatusPill variant="neutral">{t.owner}</StatusPill>,
              due: t.due,
            }))}
          />
        </SectionCard>

        <SectionCard
          title="Low stock watch"
          dense
          action={
            <Link
              href="/inventory/low-stock"
              className="text-sky-400 hover:text-sky-300"
            >
              Inventory →
            </Link>
          }
        >
          <DataTable
            dense
            columns={[
              { id: "sku", header: "SKU" },
              { id: "sellable", header: "Sellable", align: "right" },
              { id: "channel", header: "Loc.", align: "right" },
            ]}
            rows={MOCK_BOTTOM_LOW_STOCK.map((r) => ({
              sku: (
                <span className="font-mono text-[11px] text-sky-400/90">
                  {r.sku}
                </span>
              ),
              sellable: r.sellable,
              channel: r.channel,
            }))}
          />
        </SectionCard>
      </section>
    </div>
  );
}
