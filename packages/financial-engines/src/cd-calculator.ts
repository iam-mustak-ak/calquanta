// Certificate of deposit growth.
// Banks quote APY, which already includes compounding: balance = P × (1 + APY)^(months ÷ 12).
// When only the APR (nominal rate) and compounding frequency are known:
// APY = (1 + APR ÷ n)^n − 1, with n = 365 (daily), 12, 4 or 1 compounding periods a year.

export type CdCompounding = "daily" | "monthly" | "quarterly" | "annually";

export const CD_PERIODS: Record<CdCompounding, number> = {
  daily: 365,
  monthly: 12,
  quarterly: 4,
  annually: 1,
};

export interface CdInput {
  deposit: number;
  /** Annual rate in percent. Interpreted as APY unless `rateIsApr` is true. */
  rate: number;
  rateIsApr?: boolean;
  compounding?: CdCompounding;
  termMonths: number;
  /** Optional marginal tax rate (federal + state) on interest, in percent. */
  taxRate?: number;
}

export interface CdYearRow {
  month: number;
  balance: number;
  interestToDate: number;
}

export interface CdResult {
  apy: number;
  apr: number;
  finalBalance: number;
  interest: number;
  /** Interest left after tax (equals `interest` with no tax rate). */
  afterTaxInterest: number;
  tax: number;
  /** Balance at the end of each year, plus the final month if the term is not whole years. */
  schedule: CdYearRow[];
}

const round2 = (n: number) => Math.round(n * 100) / 100;

export function aprToApy(aprPct: number, compounding: CdCompounding) {
  const n = CD_PERIODS[compounding];
  return (Math.pow(1 + aprPct / 100 / n, n) - 1) * 100;
}

export function apyToApr(apyPct: number, compounding: CdCompounding) {
  const n = CD_PERIODS[compounding];
  return (Math.pow(1 + apyPct / 100, 1 / n) - 1) * n * 100;
}

export function calculateCd(input: CdInput): CdResult {
  const compounding = input.compounding ?? "daily";
  const apy = input.rateIsApr ? aprToApy(input.rate, compounding) : input.rate;
  const apr = input.rateIsApr ? input.rate : apyToApr(input.rate, compounding);
  const growth = (months: number) => input.deposit * Math.pow(1 + apy / 100, months / 12);

  const months = Math.max(0, Math.round(input.termMonths));
  const schedule: CdYearRow[] = [];
  for (let m = 12; m <= months; m += 12) {
    schedule.push({ month: m, balance: round2(growth(m)), interestToDate: round2(growth(m) - input.deposit) });
  }
  if (months % 12 !== 0 || months === 0) {
    schedule.push({ month: months, balance: round2(growth(months)), interestToDate: round2(growth(months) - input.deposit) });
  }

  const finalBalance = growth(months);
  const interest = finalBalance - input.deposit;
  const tax = interest * (Math.max(0, input.taxRate ?? 0) / 100);
  return {
    apy: round2(apy * 1000) / 1000,
    apr: round2(apr * 1000) / 1000,
    finalBalance: round2(finalBalance),
    interest: round2(interest),
    afterTaxInterest: round2(interest - tax),
    tax: round2(tax),
    schedule,
  };
}
