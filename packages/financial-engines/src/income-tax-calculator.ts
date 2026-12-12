// Federal income tax estimate for tax years 2026 and 2027 (ordinary income only).
//
// Sources:
// - 2027: Rev. Proc. 2026-35 (https://www.irs.gov/pub/irs-drop/rp-26-35.pdf) §3.01 Tables 1–4
//   (rate tables), §3.05 (child tax credit $2,300, refundable $1,800), §3.15 (standard
//   deduction; additional aged/blind $1,700, $2,100 if unmarried). Reviewed 2026-12-12.
// - 2026: Rev. Proc. 2025-32 rate tables and standard deduction (same figures as
//   salary-calculator.ts), child tax credit $2,200 (refundable $1,700), additional
//   aged/blind $1,650 / $2,050.
// - Senior deduction (2025–2028, P.L. 119-21 §70103): $6,000 per person age 65+, reduced by
//   6% of MAGI over $75,000 ($150,000 joint). Not available when married filing separately.
// - Child tax credit phase-out (§24(b), not indexed): $50 per $1,000 (or part) of MAGI over
//   $200,000 ($400,000 joint).

export type TaxYear = 2026 | 2027;

export type IncomeTaxFilingStatus =
  | "single"
  | "married_filing_jointly"
  | "married_filing_separately"
  | "head_of_household";

interface Bracket {
  /** Top of the bracket (taxable income); Infinity for the last one. */
  limit: number;
  rate: number;
}

interface YearTables {
  brackets: Record<IncomeTaxFilingStatus, Bracket[]>;
  standardDeduction: Record<IncomeTaxFilingStatus, number>;
  /** Additional standard deduction per box (age 65+ or blind) for married filers. */
  agedBlindMarried: number;
  /** Additional standard deduction per box for single and head-of-household filers. */
  agedBlindUnmarried: number;
  childTaxCredit: number;
  childTaxCreditRefundable: number;
}

const brackets = (limits: number[]): Bracket[] =>
  [0.1, 0.12, 0.22, 0.24, 0.32, 0.35, 0.37].map((rate, i) => ({
    rate,
    limit: limits[i] ?? Infinity,
  }));

export const INCOME_TAX_TABLES: Record<TaxYear, YearTables> = {
  2026: {
    brackets: {
      single: brackets([12400, 50400, 105700, 201775, 256225, 640600]),
      married_filing_jointly: brackets([24800, 100800, 211400, 403550, 512450, 768700]),
      married_filing_separately: brackets([12400, 50400, 105700, 201775, 256225, 384350]),
      head_of_household: brackets([17700, 67450, 105700, 201750, 256200, 640600]),
    },
    standardDeduction: {
      single: 16100,
      married_filing_jointly: 32200,
      married_filing_separately: 16100,
      head_of_household: 24150,
    },
    agedBlindMarried: 1650,
    agedBlindUnmarried: 2050,
    childTaxCredit: 2200,
    childTaxCreditRefundable: 1700,
  },
  2027: {
    brackets: {
      single: brackets([12800, 52025, 109125, 208325, 264550, 661375]),
      married_filing_jointly: brackets([25600, 104050, 218250, 416650, 529100, 793650]),
      married_filing_separately: brackets([12800, 52025, 109125, 208325, 264550, 396825]),
      head_of_household: brackets([18250, 69650, 109100, 208300, 264550, 661350]),
    },
    standardDeduction: {
      single: 16600,
      married_filing_jointly: 33200,
      married_filing_separately: 16600,
      head_of_household: 24925,
    },
    agedBlindMarried: 1700,
    agedBlindUnmarried: 2100,
    childTaxCredit: 2300,
    childTaxCreditRefundable: 1800,
  },
};

const SENIOR_DEDUCTION = 6000;
const SENIOR_PHASEOUT_RATE = 0.06;
const isJoint = (s: IncomeTaxFilingStatus) => s === "married_filing_jointly";
const isMarried = (s: IncomeTaxFilingStatus) =>
  s === "married_filing_jointly" || s === "married_filing_separately";

export interface IncomeTaxInput {
  taxYear: TaxYear;
  filingStatus: IncomeTaxFilingStatus;
  /** Wages, salary and other ordinary income for the year. */
  grossIncome: number;
  /** Pre-tax contributions and adjustments (401(k), HSA, etc.) that reduce AGI. */
  adjustments?: number;
  /** Use itemized deductions instead of the standard deduction when larger. */
  itemizedDeductions?: number;
  /** Number of filers age 65 or older (0–2; at most 1 unless filing jointly). */
  filersAge65?: number;
  /** Number of filers who are blind (0–2; at most 1 unless filing jointly). */
  filersBlind?: number;
  /** Qualifying children under 17 for the child tax credit. */
  qualifyingChildren?: number;
  /** Federal income tax already withheld or paid in estimated payments. */
  taxWithheld?: number;
}

export interface BracketSlice {
  rate: number;
  from: number;
  to: number;
  taxedAmount: number;
  tax: number;
}

export interface IncomeTaxResult {
  adjustedGrossIncome: number;
  standardDeduction: number;
  seniorDeduction: number;
  deductionUsed: number;
  deductionType: "standard" | "itemized";
  taxableIncome: number;
  taxBeforeCredits: number;
  brackets: BracketSlice[];
  childTaxCredit: number;
  refundableChildTaxCredit: number;
  totalTax: number;
  marginalRate: number;
  /** Total tax ÷ gross income, in percent. */
  effectiveRate: number;
  /** Positive = refund, negative = amount owed. Null when no withholding was entered. */
  refundOrOwed: number | null;
}

const clampCount = (value: number | undefined, status: IncomeTaxFilingStatus) =>
  Math.min(Math.max(0, Math.floor(value ?? 0)), isJoint(status) ? 2 : 1);

const round2 = (n: number) => Math.round(n * 100) / 100;

/** Tax on taxable income from the year's rate table, with each bracket's share. */
export function taxFromBrackets(
  taxableIncome: number,
  table: Bracket[],
): { tax: number; slices: BracketSlice[]; marginalRate: number } {
  let tax = 0;
  let from = 0;
  let marginalRate = table[0]?.rate ?? 0;
  const slices: BracketSlice[] = [];
  for (const bracket of table) {
    const taxedAmount = Math.max(0, Math.min(taxableIncome, bracket.limit) - from);
    const sliceTax = taxedAmount * bracket.rate;
    slices.push({ rate: bracket.rate, from, to: bracket.limit, taxedAmount, tax: sliceTax });
    if (taxableIncome > from) marginalRate = bracket.rate;
    tax += sliceTax;
    from = bracket.limit;
  }
  return { tax: round2(tax), slices, marginalRate };
}

export function calculateIncomeTax(input: IncomeTaxInput): IncomeTaxResult {
  const tables = INCOME_TAX_TABLES[input.taxYear];
  const status = input.filingStatus;
  const gross = Math.max(0, input.grossIncome || 0);
  const agi = Math.max(0, gross - Math.max(0, input.adjustments ?? 0));

  const age65 = clampCount(input.filersAge65, status);
  const blind = clampCount(input.filersBlind, status);
  const perBox = isMarried(status) ? tables.agedBlindMarried : tables.agedBlindUnmarried;
  const standardDeduction = tables.standardDeduction[status] + (age65 + blind) * perBox;

  const itemized = Math.max(0, input.itemizedDeductions ?? 0);
  const deductionType = itemized > standardDeduction ? "itemized" : "standard";
  const baseDeduction = Math.max(standardDeduction, itemized);

  // Senior deduction is taken in addition to either the standard or itemized deduction.
  let seniorDeduction = 0;
  if (age65 > 0 && status !== "married_filing_separately") {
    const threshold = isJoint(status) ? 150000 : 75000;
    const reduction = Math.max(0, agi - threshold) * SENIOR_PHASEOUT_RATE;
    // Each eligible person's $6,000 is reduced separately.
    seniorDeduction = age65 * Math.max(0, SENIOR_DEDUCTION - reduction);
  }

  const deductionUsed = baseDeduction + seniorDeduction;
  const taxableIncome = Math.max(0, agi - deductionUsed);
  const { tax: taxBeforeCredits, slices, marginalRate } = taxFromBrackets(
    taxableIncome,
    tables.brackets[status],
  );

  // Child tax credit: phase out, then the non-refundable part offsets tax and the rest is
  // refundable up to the per-child cap and 15% of earned income over $2,500.
  const children = Math.max(0, Math.floor(input.qualifyingChildren ?? 0));
  const phaseoutStart = isJoint(status) ? 400000 : 200000;
  const phaseout = Math.ceil(Math.max(0, agi - phaseoutStart) / 1000) * 50;
  const totalCredit = Math.max(0, children * tables.childTaxCredit - phaseout);
  const childTaxCredit = Math.min(totalCredit, taxBeforeCredits);
  const refundableChildTaxCredit = Math.min(
    totalCredit - childTaxCredit,
    children * tables.childTaxCreditRefundable,
    Math.max(0, gross - 2500) * 0.15,
  );

  const totalTax = round2(taxBeforeCredits - childTaxCredit - refundableChildTaxCredit);
  const withheld = input.taxWithheld;

  return {
    adjustedGrossIncome: agi,
    standardDeduction,
    seniorDeduction: round2(seniorDeduction),
    deductionUsed: round2(deductionUsed),
    deductionType,
    taxableIncome: round2(taxableIncome),
    taxBeforeCredits,
    brackets: slices,
    childTaxCredit: round2(childTaxCredit),
    refundableChildTaxCredit: round2(refundableChildTaxCredit),
    totalTax,
    marginalRate: marginalRate * 100,
    effectiveRate: gross > 0 ? (Math.max(0, totalTax) / gross) * 100 : 0,
    refundOrOwed:
      withheld === undefined || Number.isNaN(withheld) ? null : round2(withheld - totalTax),
  };
}
