// Debt snowball and debt avalanche payoff plans.
// Each month: interest accrues on every balance (APR ÷ 12), every debt gets its minimum
// payment, and the rest of the monthly budget goes to the focus debt. When a debt is paid
// off, its minimum "rolls over" automatically because the total budget stays the same.
// Snowball focuses on the smallest starting balance; avalanche on the highest APR.

export type DebtStrategy = "snowball" | "avalanche";

export interface DebtInput {
  name: string;
  balance: number;
  /** Annual percentage rate, e.g. 22.9 */
  apr: number;
  minPayment: number;
}

export interface DebtPayoffEntry {
  name: string;
  /** Month number (1 = first month) when this debt reaches zero. */
  paidOffMonth: number;
  interestPaid: number;
}

export interface DebtPayoffPlan {
  strategy: DebtStrategy;
  months: number;
  totalInterest: number;
  totalPaid: number;
  /** Debts in the order they are paid off. */
  order: DebtPayoffEntry[];
  /** Total remaining balance at the end of each month. */
  balances: number[];
  /** False when the budget never clears the debt within 50 years. */
  paidOff: boolean;
}

const MAX_MONTHS = 600;
const EPS = 0.005;

export function focusOrder(debts: DebtInput[], strategy: DebtStrategy): number[] {
  return debts
    .map((d, i) => i)
    .sort((a, b) => {
      const da = debts[a]!;
      const db = debts[b]!;
      if (strategy === "avalanche" && db.apr !== da.apr) return db.apr - da.apr;
      if (da.balance !== db.balance) return da.balance - db.balance;
      return db.apr - da.apr || a - b;
    });
}

export function calculateDebtPayoff(
  debts: DebtInput[],
  monthlyBudget: number,
  strategy: DebtStrategy,
): DebtPayoffPlan {
  const active = debts.filter((d) => d.balance > 0);
  const balance = active.map((d) => d.balance);
  const interest = active.map(() => 0);
  const paidOffMonth = active.map(() => 0);
  const order = focusOrder(active, strategy);
  const balances: number[] = [];
  let totalPaid = 0;
  let month = 0;

  while (balance.some((b) => b > EPS) && month < MAX_MONTHS) {
    month++;
    let available = monthlyBudget;
    active.forEach((d, i) => {
      if (balance[i]! <= EPS) return;
      const charge = (balance[i]! * d.apr) / 1200;
      balance[i]! += charge;
      interest[i]! += charge;
    });
    active.forEach((d, i) => {
      if (balance[i]! <= EPS) return;
      const pay = Math.min(d.minPayment, balance[i]!, Math.max(0, available));
      balance[i]! -= pay;
      available -= pay;
      totalPaid += pay;
    });
    for (const i of order) {
      if (available <= EPS) break;
      if (balance[i]! <= EPS) continue;
      const pay = Math.min(balance[i]!, available);
      balance[i]! -= pay;
      available -= pay;
      totalPaid += pay;
    }
    balance.forEach((b, i) => {
      if (b <= EPS && paidOffMonth[i] === 0) paidOffMonth[i] = month;
    });
    balances.push(Math.max(0, balance.reduce((s, b) => s + Math.max(0, b), 0)));
  }

  const paidOff = balance.every((b) => b <= EPS);
  return {
    strategy,
    months: month,
    totalInterest: Math.round(interest.reduce((s, x) => s + x, 0) * 100) / 100,
    totalPaid: Math.round(totalPaid * 100) / 100,
    order: active
      .map((d, i) => ({ name: d.name, paidOffMonth: paidOffMonth[i]!, interestPaid: Math.round(interest[i]! * 100) / 100 }))
      .filter((e) => e.paidOffMonth > 0)
      .sort((a, b) => a.paidOffMonth - b.paidOffMonth),
    balances,
    paidOff,
  };
}
