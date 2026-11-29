import { describe, it, expect } from 'vitest';
import { calculateRwhPlan, calculateCostScenarios, calculateMonthlyHarvest } from './calculator';
import type { PlanInputs } from '../types/rwh';

const base = {
  plotLength: 40,
  plotWidth: 30,
  roofAreaSqFt: 1000,
  roofSurface: 'Concrete terrace (RCC)',
  soilType: 'Red soil or laterite',
  openGroundSqFt: 100,
  peopleCount: 4,
  propertyType: 'Independent house',
  yearBuilt: 2015,
  existingBorewell: false,
  mainWaterSource: 'Private tanker',
  area: 'Yelahanka',
} as unknown as PlanInputs;

describe('calculateRwhPlan', () => {
  it('computes annual harvest = rain x area x runoff x efficiency', () => {
    const out = calculateRwhPlan(base);
    const roofM2 = 1000 * 0.092903;
    expect(out.estimatedAnnualHarvestLitres).toBe(Math.round(970 * roofM2 * 0.8 * 0.85));
  });

  it('caps usable water at annual non-drinking demand', () => {
    const out = calculateRwhPlan({ ...base, peopleCount: 1 });
    expect(out.waterCouldUseLitres).toBeLessThanOrEqual(out.nonDrinkingDemandLitres);
    expect(out.shareDemandCoveredPct).toBeLessThanOrEqual(100);
  });

  it('never sizes a tank below 1 m3', () => {
    expect(calculateRwhPlan({ ...base, peopleCount: 0 }).tankVolumeM3).toBeGreaterThanOrEqual(1);
  });

  it('flags plots of 2,400 sq ft or more as likely required', () => {
    const out = calculateRwhPlan({ ...base, plotLength: 60, plotWidth: 40 });
    expect(out.complianceStatus).toBe('Likely required');
  });

  it('flags 1,200+ sq ft plots only when built 2021 or later', () => {
    const plot = { ...base, plotLength: 40, plotWidth: 30 };
    expect(calculateRwhPlan({ ...plot, yearBuilt: 2015 }).complianceStatus).toBe('Recommended / check');
    expect(calculateRwhPlan({ ...plot, yearBuilt: 2022 }).complianceStatus).toBe('Likely required');
  });

  it('handles a zero roof area without NaN', () => {
    const out = calculateRwhPlan({ ...base, roofAreaSqFt: 0 });
    expect(Number.isFinite(out.estimatedAnnualHarvestLitres)).toBe(true);
    expect(out.downpipeEstimate).toBe(1);
  });
});

describe('calculateCostScenarios', () => {
  it('orders payback Optimistic <= Base <= Conservative', () => {
    const out = calculateRwhPlan(base);
    const [cons, mid, opt] = calculateCostScenarios(base, out);
    // null means "never pays back", so treat it as Infinity
    const yrs = (s: { simplePaybackYears: number | null }) => s.simplePaybackYears ?? Infinity;
    expect(yrs(opt)).toBeLessThanOrEqual(yrs(mid));
    expect(yrs(mid)).toBeLessThanOrEqual(yrs(cons));
  });

  it('starts the cash-flow series at minus the install cost', () => {
    const out = calculateRwhPlan(base);
    const [, mid] = calculateCostScenarios(base, out);
    expect(mid.cumulative10Years[0]).toBe(-mid.installationCost);
    expect(mid.cumulative10Years).toHaveLength(11);
  });
});

describe('calculateMonthlyHarvest', () => {
  it('splits the annual harvest across 12 months that sum to the total', () => {
    const months = calculateMonthlyHarvest(970, 100, 0.8);
    expect(months).toHaveLength(12);
    const sum = months.reduce((a, m) => a + m.harvestLitres, 0);
    expect(Math.abs(sum - Math.round(970 * 100 * 0.8 * 0.85))).toBeLessThan(12);
  });
});
