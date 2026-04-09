import { DashboardSection } from "@/components/dashboard-section";
import { DataPeriodCaption } from "@/components/data-period-caption";
import { PageBody } from "@/components/page-body";
import { PageHeader } from "@/components/page-header";
import { MOCK_NET_CONTRIBUTION, MOCK_PL_LINES } from "@/lib/mocks/finance";

export default function PlPage() {
  return (
    <>
      <PageHeader
        title="P&L"
        description="Revenue through contribution — COGS, fees, shipping, and ad spend in one structure (mock)."
      />
      <DataPeriodCaption />
      <PageBody>
        <DashboardSection title="Statement (normalized mock)">
          <ul className="divide-y divide-slate-800/80">
            {MOCK_PL_LINES.map((line) => (
              <li
                key={line.label}
                className="flex justify-between py-3 text-sm first:pt-0"
              >
                <span className="text-slate-300">{line.label}</span>
                <span
                  className={`font-mono font-medium ${
                    line.amountUsd >= 0 ? "text-white" : "text-slate-400"
                  }`}
                >
                  {line.amountUsd < 0 ? "−" : ""}$
                  {Math.abs(line.amountUsd).toLocaleString()}
                </span>
              </li>
            ))}
            <li className="flex justify-between border-t border-slate-700 py-4 text-base font-semibold">
              <span className="text-white">Net contribution</span>
              <span className="text-emerald-400">
                ${MOCK_NET_CONTRIBUTION.netContributionUsd.toLocaleString()}
              </span>
            </li>
          </ul>
          <p className="mt-2 text-xs text-slate-500">
            Margin on revenue:{" "}
            {(MOCK_NET_CONTRIBUTION.marginPct * 100).toFixed(1)}% (mock)
          </p>
        </DashboardSection>
      </PageBody>
    </>
  );
}
