/**
 * Workspace UI defaults — integration connection state comes from GET /api/integrations/status.
 */

import type { IntegrationPlatform } from "@radenergy/shared-types";

/** @deprecated Use IntegrationStatus from @radenergy/shared-types */
export type { IntegrationStatus as IntegrationConnectionStatus } from "@radenergy/shared-types";

export interface IntegrationPlatformCatalogEntry {
  id: IntegrationPlatform;
  name: string;
  shortName: string;
  description: string;
}

export const INTEGRATION_PLATFORM_CATALOG: IntegrationPlatformCatalogEntry[] = [
  {
    id: "amazon",
    name: "Amazon Selling Partner",
    shortName: "Amazon",
    description:
      "FBA inventory, orders, and MCF — SP-API with LWA and role-scoped credentials.",
  },
  {
    id: "shopify",
    name: "Shopify Admin",
    shortName: "Shopify",
    description:
      "Storefront orders, products, and fulfillment — Admin API with scoped access token.",
  },
  {
    id: "meta",
    name: "Meta Ads",
    shortName: "Meta Ads",
    description:
      "Campaigns, spend, and attributed conversions — Marketing API with system user token.",
  },
  {
    id: "klaviyo",
    name: "Klaviyo",
    shortName: "Klaviyo",
    description:
      "Campaigns, flows, and list growth — private API key with revision-aware requests.",
  },
  {
    id: "gorgias",
    name: "Gorgias",
    shortName: "Gorgias",
    description:
      "Tickets, macros, and CSAT — REST API with email + API key authentication.",
  },
];

export type CredentialFieldType = "text" | "password" | "textarea";

export interface CredentialFieldDef {
  id: string;
  label: string;
  type: CredentialFieldType;
  placeholder?: string;
  hint?: string;
}

/** Field ids only — values never persisted in the browser */
export const PLATFORM_CREDENTIAL_FIELDS: Record<string, CredentialFieldDef[]> = {
  amazon: [
    {
      id: "clientId",
      label: "LWA Client ID",
      type: "text",
      placeholder: "amzn1.application-oa2-client...",
    },
    {
      id: "clientSecret",
      label: "LWA Client Secret",
      type: "password",
      placeholder: "••••••••",
    },
    {
      id: "refreshToken",
      label: "Refresh Token",
      type: "textarea",
      placeholder: "Atzr|...",
      hint: "Rotate regularly; stored encrypted server-side only.",
    },
    {
      id: "marketplaceIds",
      label: "Marketplace IDs",
      type: "textarea",
      placeholder: "ATVPDKIKX0DER, ...",
    },
  ],
  shopify: [
    {
      id: "shopDomain",
      label: "Shop domain",
      type: "text",
      placeholder: "your-store.myshopify.com",
    },
    {
      id: "accessToken",
      label: "Admin API access token",
      type: "password",
      placeholder: "shpat_...",
    },
  ],
  meta: [
    { id: "appId", label: "App ID", type: "text" },
    { id: "appSecret", label: "App Secret", type: "password" },
    { id: "accessToken", label: "System user access token", type: "password" },
    { id: "adAccountId", label: "Ad Account ID", type: "text", placeholder: "act_..." },
  ],
  klaviyo: [
    {
      id: "apiKey",
      label: "Private API key",
      type: "password",
      placeholder: "pk_...",
    },
  ],
  gorgias: [
    { id: "subdomain", label: "Subdomain", type: "text", placeholder: "your-brand" },
    { id: "email", label: "Account email", type: "text" },
    { id: "apiKey", label: "API key", type: "password" },
  ],
};

export const MOCK_SYNC_JOBS = [
  {
    id: "full",
    name: "Full workspace sync",
    schedule: "Every 4h",
    lastRun: "2026-04-09T14:32:00Z",
    lastStatus: "success" as const,
    durationSec: 184,
  },
  {
    id: "amazon-orders",
    name: "Amazon orders delta",
    schedule: "Every 15m",
    lastRun: "2026-04-09T14:30:00Z",
    lastStatus: "success" as const,
    durationSec: 22,
  },
  {
    id: "meta-ads",
    name: "Meta Ads performance",
    schedule: "Every 1h",
    lastRun: "2026-04-08T22:10:00Z",
    lastStatus: "warning" as const,
    durationSec: 41,
  },
];
