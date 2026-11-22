export function monthlyPayment(principal: number, annualRatePct: number, months: number) {
    const r = annualRatePct / 100 / 12;
    return r === 0 ? principal / months : (principal * r) / (1 - Math.pow(1 + r, -months));
}

/**
 * True APR when an origination fee is taken out of the loan proceeds:
 * the rate at which the payments repay only the cash actually received.
 */
export function aprWithFee(principal: number, annualRatePct: number, months: number, feePct: number) {
    const payment = monthlyPayment(principal, annualRatePct, months);
    const received = principal * (1 - feePct / 100);
    if (feePct <= 0) return annualRatePct;
    let lo = 0;
    let hi = 2; // 200% annual
    for (let i = 0; i < 100; i++) {
        const mid = (lo + hi) / 2;
        const pv = mid === 0 ? payment * months : (payment * (1 - Math.pow(1 + mid / 12, -months))) / (mid / 12);
        if (pv > received) lo = mid;
        else hi = mid;
    }
    return ((lo + hi) / 2) * 100;
}

export interface ScheduleYear {
    year: number;
    principal: number;
    interest: number;
    balance: number;
}

export function yearlySchedule(principal: number, annualRatePct: number, months: number): ScheduleYear[] {
    const r = annualRatePct / 100 / 12;
    const payment = monthlyPayment(principal, annualRatePct, months);
    const rows: ScheduleYear[] = [];
    let balance = principal;
    for (let m = 1; m <= months; m++) {
        const interest = balance * r;
        const toPrincipal = Math.min(balance, payment - interest);
        balance = Math.max(0, balance - toPrincipal);
        const year = Math.ceil(m / 12);
        const row = rows[year - 1] ?? (rows[year - 1] = { year, principal: 0, interest: 0, balance: 0 });
        row.principal += toPrincipal;
        row.interest += interest;
        row.balance = balance;
    }
    return rows;
}
