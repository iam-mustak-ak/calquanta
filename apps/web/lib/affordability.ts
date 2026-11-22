export interface AffordabilityInput {
    annualIncome: number;
    monthlyDebts: number;
    downPayment: number;
    ratePct: number; // annual mortgage rate
    years: number;
    propertyTaxPct: number; // annual, % of home price
    insuranceAnnual: number;
    hoaMonthly: number;
    pmiPct: number; // annual, % of loan, charged when the down payment is under 20%
    frontEndPct: number; // max housing cost / gross monthly income
    backEndPct: number; // max total debt / gross monthly income
}

export interface AffordabilityResult {
    price: number;
    loan: number;
    maxHousingPayment: number;
    principalInterest: number;
    tax: number;
    insurance: number;
    hoa: number;
    pmi: number;
    totalPayment: number;
    limitedBy: "front-end" | "back-end";
}

/** Monthly principal-and-interest payment per dollar borrowed. */
export function paymentFactor(ratePct: number, years: number) {
    const n = years * 12;
    const r = ratePct / 100 / 12;
    return r === 0 ? 1 / n : r / (1 - Math.pow(1 + r, -n));
}

export function maxHomePrice(input: AffordabilityInput): AffordabilityResult | null {
    const { annualIncome, monthlyDebts, downPayment, years } = input;
    if (annualIncome <= 0 || years <= 0 || downPayment < 0) return null;
    const monthlyIncome = annualIncome / 12;
    const front = (input.frontEndPct / 100) * monthlyIncome;
    const back = (input.backEndPct / 100) * monthlyIncome - monthlyDebts;
    const maxHousing = Math.min(front, back);
    const limitedBy = front <= back ? "front-end" : "back-end";

    const f = paymentFactor(input.ratePct, years);
    const t = input.propertyTaxPct / 100 / 12;
    const p = input.pmiPct / 100 / 12;
    const fixed = input.insuranceAnnual / 12 + input.hoaMonthly;
    const budget = maxHousing - fixed;

    // Price where payment == budget, with and without PMI (payment is linear in price in each regime).
    const noPmi = (budget + f * downPayment) / (f + t);
    const withPmi = (budget + (f + p) * downPayment) / (f + t + p);
    let price: number;
    if (noPmi <= downPayment / 0.2) price = noPmi; // at least 20% down: no PMI
    else if (withPmi > downPayment / 0.2) price = withPmi;
    else price = downPayment / 0.2; // the 20%-down boundary is the most you can afford
    price = Math.max(downPayment, price, 0);
    if (budget <= 0) price = downPayment;

    const loan = Math.max(0, price - downPayment);
    const pmi = loan > 0 && loan > price * 0.8 + 1e-6 ? loan * p : 0;
    const principalInterest = loan * f;
    const tax = price * t;
    const insurance = input.insuranceAnnual / 12;
    return {
        price,
        loan,
        maxHousingPayment: Math.max(0, maxHousing),
        principalInterest,
        tax,
        insurance,
        hoa: input.hoaMonthly,
        pmi,
        totalPayment: principalInterest + tax + insurance + input.hoaMonthly + pmi,
        limitedBy,
    };
}
