/**
 * Mock financial & operational intelligence — normalized fixtures only.
 * Accepts custom `DateRange`; uses 30/60/90 planning horizons where applicable.
 */

import type {
  CapitalRequirement,
  CashAccount,
  CashFlowSnapshot,
  DateRange,
  PlanningHorizonDays,
  ProfitAndLoss,
  PurchasePlanningItem,
  ReorderForecast,
  SupplierShipment,
  TreasurySnapshot,
  WorkingCapitalSnapshot,
} from "@radenergy/shared-types";
import { getDefaultMockDateRange } from "./date-range.js";
import {
  addCalendarDaysIso,
  dateRangeForPlanningHorizon,
  formatIsoDateUtc,
  parseIsoDateUtc,
} from "./planning-horizons.js";
import { getMockProfitAndLoss, getMockReorderForecasts } from "./mock-reporting-service.js";

function rangeOrDefault(range?: DateRange): DateRange {
  return range ?? getDefaultMockDateRange();
}

function anchorEnd(range?: DateRange): string {
  return rangeOrDefault(range).end;
}

/** Cash accounts with available / committed / projected per account */
export function getMockCashAccounts(dateRange?: DateRange): CashAccount[] {
  const r = rangeOrDefault(dateRange);
  const asOf = `${r.end}T16:00:00Z`;
  return [
    {
      id: "chase-op",
      name: "Operating",
      institution: "Chase ****4402",
      currency: "USD",
      availableCashUsd: 412_200,
      committedCashUsd: 48_600,
      projectedBalanceUsd: 398_400,
      asOf,
    },
    {
      id: "svb-pay",
      name: "Payroll",
      institution: "SVB ****8811",
      currency: "USD",
      availableCashUsd: 186_900,
      committedCashUsd: 122_000,
      projectedBalanceUsd: 171_200,
      asOf,
    },
    {
      id: "mercury-res",
      name: "Reserve",
      institution: "Mercury ****1022",
      currency: "USD",
      availableCashUsd: 329_300,
      committedCashUsd: 0,
      projectedBalanceUsd: 334_800,
      asOf,
    },
  ];
}

/** Rollup treasury + forward mock balances by 30/60/90 from range end */
export function getMockTreasurySnapshot(dateRange?: DateRange): TreasurySnapshot {
  const r = rangeOrDefault(dateRange);
  const accounts = getMockCashAccounts(r);
  const totalAvailable = accounts.reduce((a, x) => a + x.availableCashUsd, 0);
  const totalCommitted = accounts.reduce((a, x) => a + x.committedCashUsd, 0);
  const projected = accounts.reduce((a, x) => a + x.projectedBalanceUsd, 0);
  return {
    dateRange: r,
    asOf: `${r.end}T16:00:00Z`,
    currency: "USD",
    accounts,
    totalAvailableCashUsd: totalAvailable,
    totalCommittedCashUsd: totalCommitted,
    projectedBalanceUsd: projected,
    projectedBalanceByHorizon: {
      30: projected + 42_000,
      60: projected + 18_000,
      90: projected - 12_000,
    },
  };
}

export function getMockCashFlowSnapshot(dateRange?: DateRange): CashFlowSnapshot {
  const r = rangeOrDefault(dateRange);
  const start = parseIsoDateUtc(r.start);
  const end = parseIsoDateUtc(r.end);
  const days =
    Math.max(1, Math.round((end.getTime() - start.getTime()) / 86400000) + 1);
  const scale = days / 30;
  const inflows = Math.round(412_000 * scale);
  const outflows = Math.round(398_000 * scale);
  const net = inflows - outflows;

  if (days <= 14) {
    return {
      dateRange: r,
      currency: "USD",
      totalInflowsUsd: inflows,
      totalOutflowsUsd: outflows,
      netCashUsd: net,
      buckets: [
        {
          periodStart: r.start,
          periodEnd: r.end,
          inflowsUsd: inflows,
          outflowsUsd: outflows,
          netUsd: net,
        },
      ],
    };
  }

  const b1e = addCalendarDaysIso(r.start, 6);
  const b2e = addCalendarDaysIso(r.start, 13);
  const b3e = addCalendarDaysIso(r.start, 20);
  const buckets = [
    {
      periodStart: r.start,
      periodEnd: b1e > r.end ? r.end : b1e,
      inflowsUsd: Math.round(98_000 * scale),
      outflowsUsd: Math.round(94_000 * scale),
      netUsd: Math.round(4_000 * scale),
    },
    {
      periodStart: addCalendarDaysIso(r.start, 7),
      periodEnd: b2e > r.end ? r.end : b2e,
      inflowsUsd: Math.round(102_000 * scale),
      outflowsUsd: Math.round(99_000 * scale),
      netUsd: Math.round(3_000 * scale),
    },
    {
      periodStart: addCalendarDaysIso(r.start, 14),
      periodEnd: b3e > r.end ? r.end : b3e,
      inflowsUsd: Math.round(105_000 * scale),
      outflowsUsd: Math.round(101_000 * scale),
      netUsd: Math.round(4_000 * scale),
    },
    {
      periodStart: addCalendarDaysIso(r.start, 21),
      periodEnd: r.end,
      inflowsUsd: Math.round(107_000 * scale),
      outflowsUsd: Math.round(104_000 * scale),
      netUsd: Math.round(3_000 * scale),
    },
  ];
  return {
    dateRange: r,
    currency: "USD",
    totalInflowsUsd: inflows,
    totalOutflowsUsd: outflows,
    netCashUsd: net,
    buckets,
  };
}

export function getMockWorkingCapitalSnapshot(
  dateRange?: DateRange,
): WorkingCapitalSnapshot {
  const r = rangeOrDefault(dateRange);
  return {
    dateRange: r,
    asOf: `${r.end}T12:00:00Z`,
    currency: "USD",
    netWorkingCapitalUsd: 1_842_000,
    accountsReceivableUsd: 612_000,
    accountsPayableUsd: 284_000,
    inventoryUsd: 1_514_000,
    nwcChangeVsPriorPct: 0.034,
  };
}

/**
 * Purchase lines: inventory risk drives `requiredCapitalUsd` = qty × unit cost (mock).
 */
export function getMockPurchasePlanningItems(
  dateRange?: DateRange,
): PurchasePlanningItem[] {
  void dateRange;
  return [
    {
      id: "pp-rad-2002",
      sku: "RAD-2002",
      title: "Geiger Counter Pro",
      marketplace: "amazon",
      inventoryRiskTier: "critical",
      daysOfCover: 12,
      suggestedOrderQuantity: 120,
      estimatedUnitCostUsd: 118,
      requiredCapitalUsd: 120 * 118,
      reorderForecastRef: "RAD-2002",
      planningHorizonsAffected: [30, 60],
    },
    {
      id: "pp-rad-4100",
      sku: "RAD-4100",
      title: "Calibration Kit",
      marketplace: "amazon",
      inventoryRiskTier: "high",
      daysOfCover: 8,
      suggestedOrderQuantity: 80,
      estimatedUnitCostUsd: 64,
      requiredCapitalUsd: 80 * 64,
      reorderForecastRef: "RAD-4100",
      planningHorizonsAffected: [30],
    },
    {
      id: "pp-shopify-bundle",
      sku: "RAD-SHOPI-01",
      title: "Dosimeter Bundle",
      marketplace: "shopify",
      inventoryRiskTier: "medium",
      daysOfCover: 18,
      suggestedOrderQuantity: 200,
      estimatedUnitCostUsd: 42,
      requiredCapitalUsd: 200 * 42,
      reorderForecastRef: "RAD-SHOPI-01",
      planningHorizonsAffected: [60, 90],
    },
  ];
}

export function getMockSupplierShipments(
  dateRange?: DateRange,
): SupplierShipment[] {
  const r = rangeOrDefault(dateRange);
  return [
    {
      id: "shp-mcf-14",
      reference: "ASN-MCF-14",
      supplierName: "RadSupply Co.",
      originRegion: "CN",
      destinationRegion: "US-AMZ",
      expectedArrivalDate: addCalendarDaysIso(r.end, 5),
      status: "in_transit",
      unitsExpected: 840,
      capitalCommittedUsd: 82_000,
      reportingRange: r,
    },
    {
      id: "shp-dal-01",
      reference: "PO-2398-L1",
      supplierName: "Component LLC",
      originRegion: "US-TX",
      destinationRegion: "US-3PL",
      expectedArrivalDate: addCalendarDaysIso(r.end, 2),
      status: "delivered",
      unitsExpected: 120,
      capitalCommittedUsd: 9_400,
      reportingRange: r,
    },
  ];
}

/** Capital needs linked to purchase planning + risk tier */
export function getMockCapitalRequirements(
  dateRange?: DateRange,
): CapitalRequirement[] {
  void dateRange;
  return [
    {
      id: "cap-replen-amz",
      title: "FBA replenishment — critical SKUs",
      purpose: "inventory_replenishment",
      needByDate: addCalendarDaysIso(anchorEnd(dateRange), 4),
      amountUsd: 120 * 118 + 80 * 64,
      inventoryRiskDriver: "critical",
      linkedPurchasePlanningItemIds: ["pp-rad-2002", "pp-rad-4100"],
      planningHorizonDays: 30,
    },
    {
      id: "cap-shopify-q2",
      title: "Shopify bundle buy — 60d cover",
      purpose: "inventory_replenishment",
      needByDate: addCalendarDaysIso(anchorEnd(dateRange), 18),
      amountUsd: 200 * 42,
      inventoryRiskDriver: "medium",
      linkedPurchasePlanningItemIds: ["pp-shopify-bundle"],
      planningHorizonDays: 60,
    },
    {
      id: "cap-supplier-dep",
      title: "Supplier deposit — tooling",
      purpose: "supplier_deposit",
      needByDate: addCalendarDaysIso(anchorEnd(dateRange), 45),
      amountUsd: 35_000,
      linkedPurchasePlanningItemIds: [],
      planningHorizonDays: 90,
    },
  ];
}

/** P&L for arbitrary range (reuses core mock; scales lightly by window length) */
export function getMockProfitAndLossForRange(
  dateRange?: DateRange,
): ProfitAndLoss {
  const base = getMockProfitAndLoss(dateRange);
  const r = rangeOrDefault(dateRange);
  const start = parseIsoDateUtc(r.start);
  const end = parseIsoDateUtc(r.end);
  const days =
    Math.max(1, Math.round((end.getTime() - start.getTime()) / 86400000) + 1);
  const scale = days / 30;
  const revenueUsd = Math.round(base.revenueUsd * scale);
  const cogsUsd = Math.round(base.cogsUsd * scale);
  const marketplaceFeesUsd = Math.round(base.marketplaceFeesUsd * scale);
  const shippingUsd = Math.round(base.shippingUsd * scale);
  const adSpendUsd = Math.round(base.adSpendUsd * scale);
  const refundsUsd = Math.round(base.refundsUsd * scale);
  const contributionMarginUsd =
    revenueUsd -
    cogsUsd -
    marketplaceFeesUsd -
    shippingUsd -
    adSpendUsd -
    refundsUsd;
  return {
    ...base,
    dateRange: r,
    revenueUsd,
    cogsUsd,
    marketplaceFeesUsd,
    shippingUsd,
    adSpendUsd,
    refundsUsd,
    contributionMarginUsd,
    contributionMarginPct:
      revenueUsd > 0 ? contributionMarginUsd / revenueUsd : 0,
  };
}

/**
 * Reorder forecasts with 30/60/90 `horizonSlices` + optional range anchor.
 */
export function getMockReorderForecastsForRange(
  dateRange?: DateRange,
): ReorderForecast[] {
  const endIso = anchorEnd(dateRange);
  const base = getMockReorderForecasts();
  const cap = (qty: number, unitUsd: number) => qty * unitUsd;

  const enrich = (
    row: ReorderForecast,
    unitUsd: number,
    stockoutOffset: number | null,
  ): ReorderForecast => ({
    ...row,
    reorderDate: addCalendarDaysIso(endIso, 3),
    horizonSlices: [
      {
        horizonDays: 30,
        projectedStockoutDate:
          stockoutOffset !== null
            ? addCalendarDaysIso(endIso, stockoutOffset)
            : null,
        suggestedReorderQuantity: Math.max(40, Math.round(row.reorderQuantity * 0.45)),
        estimatedCapitalUsd: cap(
          Math.max(40, Math.round(row.reorderQuantity * 0.45)),
          unitUsd,
        ),
      },
      {
        horizonDays: 60,
        projectedStockoutDate:
          stockoutOffset !== null
            ? addCalendarDaysIso(endIso, stockoutOffset + 18)
            : null,
        suggestedReorderQuantity: Math.max(60, Math.round(row.reorderQuantity * 0.75)),
        estimatedCapitalUsd: cap(
          Math.max(60, Math.round(row.reorderQuantity * 0.75)),
          unitUsd,
        ),
      },
      {
        horizonDays: 90,
        projectedStockoutDate:
          stockoutOffset !== null
            ? addCalendarDaysIso(endIso, stockoutOffset + 40)
            : null,
        suggestedReorderQuantity: row.reorderQuantity,
        estimatedCapitalUsd: cap(row.reorderQuantity, unitUsd),
      },
    ],
  });

  return [
    enrich(base[0], 118, 15),
    enrich(base[1], 64, 10),
    enrich(base[2], 42, 18),
    { ...base[3], horizonSlices: undefined },
  ];
}

/** Helpers for API/UI: canonical horizon windows anchored on range end */
export function getMockPlanningDateRanges(
  anchorEndIso?: string,
): Record<PlanningHorizonDays, DateRange> {
  const end = anchorEndIso ?? formatIsoDateUtc(new Date());
  return {
    30: dateRangeForPlanningHorizon(end, 30),
    60: dateRangeForPlanningHorizon(end, 60),
    90: dateRangeForPlanningHorizon(end, 90),
  };
}
