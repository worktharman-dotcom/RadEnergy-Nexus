import type { KpiCardProps } from "@/components/kpi-card";

/** Hardcoded Phase 1 metrics — replace with API or intelligence later */
export const MOCK_KPI_CARDS: KpiCardProps[] = [
  {
    label: "Total Revenue",
    value: "$48,920",
    hint: "Last 30 days · all channels",
  },
  {
    label: "Amazon Revenue",
    value: "$31,240",
    hint: "Orders + MCF-attributed",
  },
  {
    label: "Shopify Revenue",
    value: "$17,680",
    hint: "Direct + storefront",
  },
  {
    label: "Ad Spend",
    value: "$4,128",
    hint: "Meta · last 30 days",
  },
  {
    label: "ROAS",
    value: "2.74",
    hint: "Return on ad spend",
  },
  {
    label: "Low Stock SKUs",
    value: "6",
    hint: "Below safety threshold",
  },
];
