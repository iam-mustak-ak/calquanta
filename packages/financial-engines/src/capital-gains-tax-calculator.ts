import {
  INCOME_TAX_TABLES,
  taxFromBrackets,
  type IncomeTaxFilingStatus,
  type TaxYear,
} from "./income-tax-calculator";

// Federal tax on the sale of a capital asset for tax years 2026 and 2027.
//
// Sources:
// - 0% / 15% rate thresholds: Rev. Proc. 2025-32 §3.03 (2026) and Rev. Proc. 2026-35 §3.03
//   (2027), https://www.irs.gov/pub/irs-drop/. Reviewed 2026-12-12.
// - Stacking of long-term gains on top of ordinary income: IRC §1(h), Qualified Dividends and
//   Capital Gain Tax Worksheet (Form 1040 instructions).
// - Net investment income tax 3.8% over MAGI of $200,000 / $250,000 joint / $125,000 separate
//   (IRC §1411, not indexed).
// - Capital loss deduction against ordinary income: $3,000 ($1,500 separate), IRC §1211(b).
// - Home sale exclusion: $250,000 / $500,000 joint, IRC §121 (ownership and use 2 of 5 years).

export const CAPITAL_GAINS_THRESHOLDS: Record<
  TaxYear,
  Record<IncomeTaxFilingStatus, { zeroMax: number; fifteenMax: number }>
> = {
  2026: {
    single: { zeroMax: 49450, fifteenMax: 545500 },
    married_filing_jointly: { zeroMax: 98900, fifteenMax: 613700 },
    married_filing_separately: { zeroMax: 49450, fifteenMax: 306850 },
    head_of_household: { zeroMax: 66200, fifteenMax: 579600 },
  },
  2027: {
    single: { zeroMax: 51050, fifteenMax: 563200 },
    married_filing_jointly: { zeroMax: 102100, fifteenMax: 633600 },
    married_filing_separately: { zeroMax: 51050, fifteenMax: 316800 },
    head_of_household: { zeroMax: 68350, fifteenMax: 598400 },
  },
};

export const NIIT_RATE = 0.038;
export const NIIT_THRESHOLD: Record<IncomeTaxFilingStatus, number> = {
  single: 200000,
  married_filing_jointly: 250000,
  married_filing_separately: 125000,
  head_of_household: 200000,
};
export const HOME_SALE_EXCLUSION: Record<IncomeTaxFilingStatus, number> = {
  single: 250000,
  married_filing_jointly: 500000,
  married_filing_separately: 250000,
  head_of_household: 250000,
};

export interface CapitalGainsInput {
  taxYear: TaxYear;
  filingStatus: IncomeTaxFilingStatus;
  /** Purchase price plus improvements and buying costs (cost basis). */
  costBasis: number;
  /** Sale price. */
  salePrice: number;
  /** Selling costs such as commissions and closing costs. */
  sellingCosts?: number;
  /** Held more than one year. */
  longTerm: boolean;
  /** Other income for the year (wages, interest, etc.), before deductions. */
  otherIncome: number;
  /** Pre-tax deductions and adjustments (401(k), HSA, etc.). */
  adjustments?: number;
  /** Apply the primary-residence exclusion (long-term sales only). */
  primaryHome?: boolean;
  /** Flat state tax rate on the gain, in percent. */
  stateTaxRate?: number;
}

export interface CapitalGainsResult {
  /** Sale price − selling costs − cost basis. Negative for a loss. */
  gain: number;
  homeExclusion: number;
  taxableGain: number;
  longTerm: boolean;
  /** Long-term gain taxed at each rate. */
  taxedAt0: number;
  taxedAt15: number;
  taxedAt20: number;
  /** Extra federal income tax caused by the gain (or saved by the loss, as a negative). */
  federalTax: number;
  niit: number;
  stateTax: number;
  totalTax: number;
  /** Total tax ÷ gain, in percent (0 for a loss). */
  effectiveRate: number;
  /** Rate on the next dollar of gain (income tax + NIIT, without state). */
  marginalRate: number;
  /** Sale price − selling costs − total tax. */
  netProceeds: number;
  profitAfterTax: number;
  lossDeducted: number;
  lossCarryover: number;
}

const round2 = (n: number) => Math.round(n * 100) / 100;

/** Regular tax on taxable income that includes `ltcg` of long-term gain (Form 1040 worksheet). */
export function taxWithLongTermGain(
  taxableIncome: number,
  ltcg: number,
  year: TaxYear,
  status: IncomeTaxFilingStatus,
) {
  const brackets = INCOME_TAX_TABLES[year].brackets[status];
  const { zeroMax, fifteenMax } = CAPITAL_GAINS_THRESHOLDS[year][status];
  const gainPart = Math.min(Math.max(0, ltcg), Math.max(0, taxableIncome));
  const ordinary = Math.max(0, taxableIncome - gainPart);
  const at0 = Math.min(gainPart, Math.max(0, zeroMax - ordinary));
  const at15 = Math.min(gainPart - at0, Math.max(0, fifteenMax - ordinary - at0));
  const at20 = gainPart - at0 - at15;
  const tax = taxFromBrackets(ordinary, brackets).tax + at15 * 0.15 + at20 * 0.2;
  // The worksheet uses the smaller of this and the tax on all income at ordinary rates.
  const regular = taxFromBrackets(Math.max(0, taxableIncome), brackets).tax;
  return { tax: Math.min(tax, regular), at0, at15, at20 };
}

export function calculateCapitalGainsTax(input: CapitalGainsInput): CapitalGainsResult {
  const { taxYear: year, filingStatus: status } = input;
  const deduction = INCOME_TAX_TABLES[year].standardDeduction[status];
  const proceeds = Math.max(0, input.salePrice) - Math.max(0, input.sellingCosts ?? 0);
  const gain = proceeds - Math.max(0, input.costBasis);
  const otherAgi = Math.max(0, Math.max(0, input.otherIncome) - Math.max(0, input.adjustments ?? 0));

  const homeExclusion =
    input.primaryHome && input.longTerm && gain > 0 ? Math.min(gain, HOME_SALE_EXCLUSION[status]) : 0;
  const taxableGain = Math.max(0, gain - homeExclusion);

  // Losses offset up to $3,000 ($1,500 separate) of other income; the rest carries forward.
  const lossLimit = status === "married_filing_separately" ? 1500 : 3000;
  // A loss on a personal residence is not deductible at all.
  const deductibleLoss = gain < 0 && !input.primaryHome;
  const lossDeducted = deductibleLoss ? Math.min(-gain, lossLimit, otherAgi) : 0;
  const lossCarryover = deductibleLoss ? -gain - lossDeducted : 0;

  const baseTaxable = Math.max(0, otherAgi - deduction);
  const baseTax = taxFromBrackets(baseTaxable, INCOME_TAX_TABLES[year].brackets[status]).tax;

  const agiWith = otherAgi + taxableGain - lossDeducted;
  const taxableWith = Math.max(0, agiWith - deduction);
  const withGain = input.longTerm
    ? taxWithLongTermGain(taxableWith, taxableGain, year, status)
    : { tax: taxFromBrackets(taxableWith, INCOME_TAX_TABLES[year].brackets[status]).tax, at0: 0, at15: 0, at20: 0 };
  const federalTax = round2(withGain.tax - baseTax);

  // NIIT applies to the smaller of the investment gain and MAGI above the threshold.
  const niit = round2(
    Math.min(taxableGain, Math.max(0, agiWith - NIIT_THRESHOLD[status])) * NIIT_RATE,
  );
  const stateTax = round2(taxableGain * (Math.max(0, input.stateTaxRate ?? 0) / 100));
  const totalTax = round2(federalTax + niit + stateTax);

  // Marginal rate: tax on one more $100 of gain.
  const bump = 100;
  const taxableBump = Math.max(0, agiWith + bump - deduction);
  const bumpTax = input.longTerm
    ? taxWithLongTermGain(taxableBump, taxableGain + bump, year, status).tax
    : taxFromBrackets(taxableBump, INCOME_TAX_TABLES[year].brackets[status]).tax;
  const bumpNiit =
    Math.min(taxableGain + bump, Math.max(0, agiWith + bump - NIIT_THRESHOLD[status])) * NIIT_RATE;
  const marginalRate = gain > 0 ? round2(((bumpTax - withGain.tax + bumpNiit - niit) / bump) * 100) : 0;

  return {
    gain: round2(gain),
    homeExclusion: round2(homeExclusion),
    taxableGain: round2(taxableGain),
    longTerm: input.longTerm,
    taxedAt0: round2(withGain.at0),
    taxedAt15: round2(withGain.at15),
    taxedAt20: round2(withGain.at20),
    federalTax,
    niit,
    stateTax,
    totalTax,
    effectiveRate: gain > 0 ? round2((Math.max(0, totalTax) / gain) * 100) : 0,
    marginalRate,
    netProceeds: round2(proceeds - totalTax),
    profitAfterTax: round2(gain - totalTax),
    lossDeducted: round2(lossDeducted),
    lossCarryover: round2(lossCarryover),
  };
}
