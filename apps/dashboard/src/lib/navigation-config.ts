/** Workflow-based IA — URLs only, no secrets */

export interface NavSubItem {
  href: string;
  label: string;
}

export interface NavGroup {
  id: string;
  label: string;
  items: NavSubItem[];
}

export type NavRootItem =
  | { type: "link"; href: string; label: string }
  | { type: "group"; id: string; label: string; items: NavSubItem[] };

export const DASHBOARD_NAV: NavRootItem[] = [
  { type: "link", href: "/", label: "Overview" },
  {
    type: "group",
    id: "performance",
    label: "Performance",
    items: [
      { href: "/performance/sales", label: "Sales Overview" },
      { href: "/performance/channels", label: "Channel Performance" },
      { href: "/performance/comparison", label: "Date Comparison" },
    ],
  },
  {
    type: "group",
    id: "inventory",
    label: "Inventory",
    items: [
      { href: "/inventory/health", label: "Inventory Health" },
      { href: "/inventory/low-stock", label: "Low Stock" },
      { href: "/inventory/reorder-forecast", label: "Reorder Forecast" },
      { href: "/inventory/purchase-orders", label: "Purchase Orders" },
    ],
  },
  {
    type: "group",
    id: "finance",
    label: "Finance",
    items: [
      { href: "/finance/pl", label: "P&L" },
      { href: "/finance/contribution-margin", label: "Contribution Margin" },
      { href: "/finance/ad-efficiency", label: "Ad Efficiency" },
      { href: "/finance/cash-flow", label: "Cash Flow" },
      { href: "/finance/bank-capital", label: "Bank & Capital" },
    ],
  },
  {
    type: "group",
    id: "operations",
    label: "Operations",
    items: [
      { href: "/operations/purchase-planning", label: "Purchase Planning" },
      { href: "/operations/supplier-pipeline", label: "Supplier Pipeline" },
      { href: "/operations/inbound-shipments", label: "Inbound Shipments" },
    ],
  },
  {
    type: "group",
    id: "marketing",
    label: "Marketing",
    items: [
      { href: "/marketing/meta", label: "Meta Ads" },
      { href: "/marketing/klaviyo", label: "Klaviyo" },
    ],
  },
  {
    type: "group",
    id: "support",
    label: "Support",
    items: [{ href: "/support/gorgias", label: "Gorgias" }],
  },
  {
    type: "group",
    id: "platforms",
    label: "Platforms",
    items: [
      { href: "/platforms/amazon", label: "Amazon" },
      { href: "/platforms/shopify", label: "Shopify" },
      {
        href: "/platforms/other-marketplaces",
        label: "Other Marketplaces",
      },
    ],
  },
  { type: "link", href: "/alerts", label: "Alerts" },
  { type: "link", href: "/settings", label: "Settings" },
];
