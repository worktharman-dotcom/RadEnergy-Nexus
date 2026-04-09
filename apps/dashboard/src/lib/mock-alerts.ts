export interface MockAlert {
  id: string;
  severity: "info" | "warning" | "critical";
  title: string;
  detail: string;
  source: string;
}

export const MOCK_ALERTS: MockAlert[] = [
  {
    id: "1",
    severity: "warning",
    title: "Low MCF stock",
    detail: "RAD-2002 is below safety stock (18 sellable).",
    source: "Amazon",
  },
  {
    id: "2",
    severity: "info",
    title: "Klaviyo flow paused",
    detail: "Win-back 90d paused for template review.",
    source: "Klaviyo",
  },
  {
    id: "3",
    severity: "critical",
    title: "Ad spend pacing",
    detail: "Meta daily spend is 22% above 7-day average.",
    source: "Meta Ads",
  },
];
