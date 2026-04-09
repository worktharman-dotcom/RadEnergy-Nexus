/**
 * Normalized financial & operational models for treasury, working capital,
 * procurement, and planning horizons. No vendor credentials.
 */

import type { DateRange, MarketplaceSalesChannel } from "./reporting-models.js";

/** Standard planning windows for mock intelligence and UI toggles */
export type PlanningHorizonDays = 30 | 60 | 90;

/** Bank / cash pool — available vs committed vs projected */
export interface CashAccount {
  id: string;
  name: string;
  institution?: string;
  currency: string;
  /** Spendable balance (mock) */
  availableCashUsd: number;
  /** Allocated to open POs, cards, tax holds — not spendable */
  committedCashUsd: number;
  /** Projected end-of-period balance for the snapshot `dateRange` / horizon */
  projectedBalanceUsd: number;
  asOf: string;
}

/** Cash movement summary for a custom reporting range */
export interface CashFlowSnapshot {
  dateRange: DateRange;
  currency: string;
  totalInflowsUsd: number;
  totalOutflowsUsd: number;
  netCashUsd: number;
  /** Sub-period buckets (e.g. weekly) for charts */
  buckets?: CashFlowBucket[];
}

export interface CashFlowBucket {
  periodStart: string;
  periodEnd: string;
  inflowsUsd: number;
  outflowsUsd: number;
  netUsd: number;
}

/** NWC snapshot aligned to a reporting range */
export interface WorkingCapitalSnapshot {
  dateRange: DateRange;
  asOf: string;
  currency: string;
  netWorkingCapitalUsd: number;
  accountsReceivableUsd: number;
  accountsPayableUsd: number;
  inventoryUsd: number;
  nwcChangeVsPriorPct?: number;
}

export type InventoryRiskTier = "low" | "medium" | "high" | "critical";

/**
 * Purchase plan line — ties inventory risk to capital required for the buy.
 */
export interface PurchasePlanningItem {
  id: string;
  sku: string;
  title?: string;
  marketplace: MarketplaceSalesChannel;
  inventoryRiskTier: InventoryRiskTier;
  /** Days of cover from velocity mock; null if unknown */
  daysOfCover: number | null;
  suggestedOrderQuantity: number;
  estimatedUnitCostUsd: number;
  /** Capital required to execute the suggested order (normalized) */
  requiredCapitalUsd: number;
  /** Cross-reference to reorder intelligence row */
  reorderForecastRef?: string;
  /** Which standard horizons this SKU affects */
  planningHorizonsAffected: PlanningHorizonDays[];
}

export type SupplierShipmentStatus =
  | "planned"
  | "in_transit"
  | "customs"
  | "delivered"
  | "delayed";

/** Inbound / supplier shipment with committed capital */
export interface SupplierShipment {
  id: string;
  reference: string;
  supplierName: string;
  originRegion?: string;
  destinationRegion?: string;
  expectedArrivalDate: string;
  status: SupplierShipmentStatus;
  unitsExpected: number;
  capitalCommittedUsd: number;
  /** Reporting window this row was evaluated under */
  reportingRange?: DateRange;
}

export type CapitalRequirementPurpose =
  | "inventory_replenishment"
  | "supplier_deposit"
  | "logistics"
  | "other";

/**
 * Funding need — links procurement to inventory risk and planning horizon.
 */
export interface CapitalRequirement {
  id: string;
  title: string;
  purpose: CapitalRequirementPurpose;
  needByDate: string;
  amountUsd: number;
  inventoryRiskDriver?: InventoryRiskTier;
  linkedPurchasePlanningItemIds: string[];
  planningHorizonDays: PlanningHorizonDays;
}

/** Aggregate treasury view for bank + capital UI */
export interface TreasurySnapshot {
  dateRange: DateRange;
  asOf: string;
  currency: string;
  accounts: CashAccount[];
  totalAvailableCashUsd: number;
  totalCommittedCashUsd: number;
  projectedBalanceUsd: number;
  /** Forward mock balances by horizon (from `dateRange.end`) */
  projectedBalanceByHorizon?: Partial<Record<PlanningHorizonDays, number>>;
}
