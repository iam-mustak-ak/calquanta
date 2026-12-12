// Calculation methods for calculator pages (server-only).
//
// Rules: every formula below is transcribed from the code the calculator actually runs
// (cited per entry), and every worked-example number is computed by calling that code
// here, at build time, so the page can never drift from the calculator.
import {
    calculateAutoLoan,
    calculateCompoundInterest,
    calculateCreditCardPayoff,
    calculateEmergencyFund,
    calculateHistoricalInflation,
    calculateInflation,
    calculateSimpleLoan,
    calculateStockProfit,
} from "@workspace/financial-engines";
import { batch2Methods } from "./calculation-methods-batch2";
import { batch2bMethods } from "./calculation-methods-batch2b";
import { batch3Methods } from "./calculation-methods-batch3";

export interface CalculationMethodData {
    title: string;
    intro: string;
    formulas: { label: string; expression: string }[];
    variables: { symbol: string; meaning: string }[];
    example: { scenario: string; steps: string[]; result: string };
    notes: string[];
}

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });
const num = (n: number, d = 2) => n.toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: 0 });
const START = new Date(2026, 0, 1);

const methods: Record<string, () => CalculationMethodData> = {
    // packages/financial-engines/src/compound-interest-calculator.ts
    "/tools/compound-interest-calculator": () => {
        const r = calculateCompoundInterest({ initialDeposit: 5000, monthlyContribution: 200, interestRate: 6, years: 10, compoundingFrequency: "monthly" });
        return {
            title: "How compound interest is calculated",
            intro: "The calculator works month by month. Each month it adds one month of interest to the balance, then adds your monthly contribution. Interest earned in earlier months therefore earns interest itself.",
            formulas: [
                { label: "Each month", expression: "Bₘ = Bₘ₋₁ × (1 + r ÷ 12) + C" },
                { label: "Equivalent closed form after n months", expression: "FV = P(1 + i)ⁿ + C × ((1 + i)ⁿ − 1) ÷ i,  where i = r ÷ 12" },
            ],
            variables: [
                { symbol: "P", meaning: "Initial deposit" },
                { symbol: "C", meaning: "Monthly contribution, added at the end of each month" },
                { symbol: "r", meaning: "Annual interest rate as a decimal (6% = 0.06)" },
                { symbol: "n", meaning: "Number of months (years × 12)" },
                { symbol: "Bₘ", meaning: "Balance at the end of month m" },
            ],
            example: {
                scenario: "You deposit $5,000, add $200 every month and earn 6% a year for 10 years.",
                steps: [
                    "Monthly rate i = 0.06 ÷ 12 = 0.005, and n = 10 × 12 = 120 months.",
                    `Your contributions total $5,000 + $200 × 120 = ${usd(r.totalPrincipal)}.`,
                    `Applying the monthly formula 120 times gives a balance of ${usd(r.totalAmount)}.`,
                    `Interest earned = ${usd(r.totalAmount)} − ${usd(r.totalPrincipal)} = ${usd(r.totalInterest)}.`,
                ],
                result: `Balance after 10 years: ${usd(r.totalAmount)}, of which ${usd(r.totalInterest)} is interest.`,
            },
            notes: [
                "Interest compounds monthly and the rate stays the same for the whole period.",
                "Contributions are made at the end of each month, so a contribution earns interest from the following month.",
                "Taxes, fees and inflation are not deducted. Real investment returns vary from year to year and can be negative.",
                "Amounts are calculated with exact decimal arithmetic and rounded to cents for display.",
            ],
        };
    },

    // packages/financial-engines/src/amortization-calculator.ts (calculateSimpleLoan)
    "/tools/amortization-schedule": () => {
        const r = calculateSimpleLoan({ loanAmount: 20000, interestRate: 7, loanTermYears: 5, startDate: START });
        const first = r.amortizationSchedule[0]!;
        return {
            title: "How the amortization schedule is calculated",
            intro: "A fixed-rate loan has the same payment every month. Each payment first covers the interest that has built up on the remaining balance, and the rest repays principal, so the interest share falls over time.",
            formulas: [
                { label: "Monthly payment", expression: "M = P × i(1 + i)ⁿ ÷ ((1 + i)ⁿ − 1)" },
                { label: "Each month", expression: "interest = balance × i;  principal = M − interest;  balance = balance − principal" },
            ],
            variables: [
                { symbol: "P", meaning: "Loan amount" },
                { symbol: "i", meaning: "Monthly interest rate (annual rate ÷ 12)" },
                { symbol: "n", meaning: "Number of monthly payments (years × 12)" },
                { symbol: "M", meaning: "Monthly payment" },
            ],
            example: {
                scenario: "A $20,000 loan at 7% a year, repaid over 5 years.",
                steps: [
                    "i = 0.07 ÷ 12 ≈ 0.005833 and n = 60.",
                    `M = 20,000 × i(1 + i)⁶⁰ ÷ ((1 + i)⁶⁰ − 1) = ${usd(r.monthlyPayment)}.`,
                    `Month 1: interest = $20,000 × i = ${usd(first.interestPayload)}; principal = ${usd(first.principalPayload)}.`,
                    `Over 60 payments, total interest is ${usd(r.totalInterest)}.`,
                ],
                result: `Monthly payment ${usd(r.monthlyPayment)}; total paid ${usd(r.totalCost)}.`,
            },
            notes: [
                "The rate is fixed and payments are monthly. At a 0% rate the payment is simply P ÷ n.",
                "Interest is calculated monthly on the remaining balance. Some lenders use daily interest, so their figures can differ by a few cents.",
                "Fees, insurance and taxes are not included.",
            ],
        };
    },

    // packages/financial-engines/src/auto-loan-calculator.ts
    "/tools/auto-loan-estimator": () => {
        const input = { vehiclePrice: 30000, downPayment: 3000, tradeInValue: 5000, interestRate: 6.5, loanTermMonths: 60, salesTaxRate: 7, fees: 500 };
        const r = calculateAutoLoan(input);
        return {
            title: "How the car payment is calculated",
            intro: "The calculator first works out how much you borrow (the amount financed), then applies the standard fixed-rate loan payment formula to that amount.",
            formulas: [
                { label: "Sales tax", expression: "tax = (price − trade-in) × tax rate" },
                { label: "Amount financed", expression: "P = price + tax + fees − down payment − trade-in" },
                { label: "Monthly payment", expression: "M = P × i(1 + i)ⁿ ÷ ((1 + i)ⁿ − 1),  i = annual rate ÷ 12" },
            ],
            variables: [
                { symbol: "P", meaning: "Amount financed (never below zero)" },
                { symbol: "i", meaning: "Monthly interest rate" },
                { symbol: "n", meaning: "Loan term in months" },
            ],
            example: {
                scenario: "A $30,000 car with a $5,000 trade-in, $3,000 down, 7% sales tax, $500 in fees, 6.5% APR over 60 months.",
                steps: [
                    `Tax = ($30,000 − $5,000) × 7% = ${usd(r.totalTax)}.`,
                    `Amount financed = $30,000 + ${usd(r.totalTax)} + $500 − $3,000 − $5,000 = ${usd(r.totalPrincipal)}.`,
                    `Monthly payment over 60 months at 6.5% = ${usd(r.monthlyPayment)}.`,
                    `Total interest over the loan = ${usd(r.totalInterest)}.`,
                ],
                result: `Monthly payment ${usd(r.monthlyPayment)} on ${usd(r.totalPrincipal)} financed.`,
            },
            notes: [
                "Sales tax is charged on the price minus the trade-in value. Not every state gives this trade-in tax credit; check your state's rules.",
                "Fees are financed with the loan. If you pay them upfront, subtract them from the amount financed.",
                "The rate is fixed and interest is calculated monthly. Dealer financing offers and lender quotes can differ.",
            ],
        };
    },

    // packages/financial-engines/src/credit-card-payoff-calculator.ts
    "/tools/credit-card-payoff-calculator": () => {
        const r = calculateCreditCardPayoff({ balance: 5000, interestRate: 18, monthlyPayment: 200 });
        const goal = calculateCreditCardPayoff({ balance: 5000, interestRate: 18, payoffMonths: 24 });
        return {
            title: "How credit card payoff is calculated",
            intro: "The calculator has two modes. With a fixed payment it finds how many months the balance takes to clear; with a payoff goal it finds the monthly payment needed to clear it in that time.",
            formulas: [
                { label: "Months to pay off (fixed payment)", expression: "n = −ln(1 − i × B ÷ M) ÷ ln(1 + i), rounded up" },
                { label: "Payment for a payoff goal", expression: "M = B × i(1 + i)ⁿ ÷ ((1 + i)ⁿ − 1)" },
            ],
            variables: [
                { symbol: "B", meaning: "Current balance" },
                { symbol: "i", meaning: "Monthly rate (APR ÷ 12)" },
                { symbol: "M", meaning: "Monthly payment" },
                { symbol: "n", meaning: "Number of months" },
            ],
            example: {
                scenario: "A $5,000 balance at 18% APR.",
                steps: [
                    "Monthly rate i = 0.18 ÷ 12 = 0.015, so the first month's interest is $75.",
                    `Paying $200 a month: n = −ln(1 − 0.015 × 5,000 ÷ 200) ÷ ln(1.015) → ${r.monthsToPayoff} months, with ${usd(r.totalInterest)} of interest.`,
                    `To clear it in 24 months instead, the payment is ${usd(goal.monthlyPayment)}, with ${usd(goal.totalInterest)} of interest.`,
                ],
                result: `$200 a month clears the balance in ${r.monthsToPayoff} months.`,
            },
            notes: [
                "The payment must be larger than one month's interest (balance × i); otherwise the balance never falls and the calculator shows an error.",
                "The APR stays fixed and no new purchases, fees or penalty rates are added.",
                "Card issuers usually charge interest on the average daily balance, so real statements can differ slightly.",
            ],
        };
    },

    // packages/financial-engines/src/stock-profit-calculator.ts
    "/tools/stock-profit-calculator": () => {
        const r = calculateStockProfit({ buyPrice: 40, sellPrice: 46, shares: 50, buyCommission: 4.95, sellCommission: 4.95 });
        return {
            title: "How stock profit is calculated",
            intro: "Profit is what you receive from selling, after the selling commission, minus everything you paid to buy, including the buying commission.",
            formulas: [
                { label: "Net profit", expression: "profit = (sell price × shares − sell fee) − (buy price × shares + buy fee)" },
                { label: "Return on investment", expression: "ROI = profit ÷ (buy price × shares + buy fee) × 100%" },
                { label: "Break-even sell price", expression: "break-even = buy price + (buy fee + sell fee) ÷ shares" },
            ],
            variables: [],
            example: {
                scenario: "You buy 50 shares at $40, sell them at $46 and pay $4.95 commission on each trade.",
                steps: [
                    `Total cost = 50 × $40 + $4.95 = ${usd(r.totalBuyCost)}.`,
                    `Sale proceeds = 50 × $46 − $4.95 = ${usd(r.totalSellValue)}.`,
                    `Profit = ${usd(r.totalSellValue)} − ${usd(r.totalBuyCost)} = ${usd(r.netProfit)}.`,
                    `ROI = ${usd(r.netProfit)} ÷ ${usd(r.totalBuyCost)} = ${num(r.roi)}%. Break-even sell price = ${usd(r.breakEvenPrice)}.`,
                ],
                result: `Net profit ${usd(r.netProfit)} (${num(r.roi)}% return).`,
            },
            notes: [
                "Dividends, taxes and currency conversion are not included.",
                "ROI is a simple return for the whole holding period, not an annualised rate.",
                "This is an arithmetic tool, not investment advice.",
            ],
        };
    },

    // packages/financial-engines/src/inflation-calculator.ts
    "/tools/inflation-calculator": () => {
        const p = calculateInflation({ amount: 1000, averageRate: 3, years: 10 });
        const h = calculateHistoricalInflation(100, 2000, 2024);
        return {
            title: "How the inflation calculation works",
            intro: "The calculator has two modes. “Project future” compounds an average inflation rate you choose. “Historical (US)” compares the Consumer Price Index (CPI-U annual averages from the Bureau of Labor Statistics) for two years.",
            formulas: [
                { label: "Projected cost", expression: "future cost = amount × (1 + r)ⁿ" },
                { label: "Purchasing power", expression: "future value of today's money = amount ÷ (1 + r)ⁿ" },
                { label: "Historical (US CPI)", expression: "equivalent amount = amount × CPI(target year) ÷ CPI(start year)" },
            ],
            variables: [
                { symbol: "r", meaning: "Average annual inflation rate as a decimal" },
                { symbol: "n", meaning: "Number of years" },
            ],
            example: {
                scenario: "Projecting $1,000 forward 10 years at 3% a year, and comparing $100 in 2000 with 2024 prices.",
                steps: [
                    `1.03¹⁰ ≈ 1.3439, so $1,000 of goods would cost ${usd(p.futureValue)} (total inflation ${num(p.totalInflation)}%).`,
                    `$1,000 then buys what ${usd(p.purchasingPower)} buys today.`,
                    `Historical: $100 × CPI 2024 (313.689) ÷ CPI 2000 (172.2) = ${usd(h)}.`,
                ],
                result: `$1,000 at 3% for 10 years → ${usd(p.futureValue)}.`,
            },
            notes: [
                "Projections assume the same inflation rate every year. Actual inflation varies.",
                "Historical results use national CPI-U annual averages. Prices for specific goods, and in specific places, can rise faster or slower.",
            ],
        };
    },

    // packages/financial-engines/src/emergency-fund-calculator.ts
    "/tools/emergency-fund-calculator": () => {
        const r = calculateEmergencyFund({ rentOrMortgage: 1500, utilities: 200, food: 600, transportation: 300, insurance: 200, debtPayments: 100, otherExpenses: 100, targetMonths: 6, currentSavings: 7500 });
        return {
            title: "How the emergency fund target is calculated",
            intro: "The target is your essential monthly spending multiplied by the number of months you want to be able to cover.",
            formulas: [
                { label: "Target", expression: "target = monthly expenses × months" },
                { label: "Shortfall", expression: "shortfall = max(0, target − current savings)" },
                { label: "Months covered", expression: "months covered = current savings ÷ monthly expenses" },
            ],
            variables: [],
            example: {
                scenario: "Monthly essentials of $1,500 rent, $200 utilities, $600 food, $300 transport, $200 insurance, $100 debt payments and $100 other costs; a 6-month goal and $7,500 already saved.",
                steps: [
                    `Monthly expenses = ${usd(r.totalMonthlyExpenses)}.`,
                    `Target = ${usd(r.totalMonthlyExpenses)} × 6 = ${usd(r.targetFundAmount)}.`,
                    `Shortfall = ${usd(r.targetFundAmount)} − $7,500 = ${usd(r.shortfall)}.`,
                    `Months covered now = $7,500 ÷ ${usd(r.totalMonthlyExpenses)} = ${num(r.monthsCovered, 1)} months.`,
                ],
                result: `Target ${usd(r.targetFundAmount)}; you are ${num(r.percentageSaved, 1)}% of the way there.`,
            },
            notes: [
                "Use essential costs you would still pay if your income stopped, not your total spending.",
                "How many months to save for depends on your job security, dependants and other resources. This is a planning aid, not financial advice.",
            ],
        };
    },

    // apps/web/components/calculators/TipCalculator.tsx (calculation inside the component)
    "/tools/tip-calculator": () => {
        const bill = 84.5;
        const tip = (bill * 18) / 100;
        const total = bill + tip;
        return {
            title: "How the tip is calculated",
            intro: "The tip is a percentage of the bill. The total is then split evenly between the number of people.",
            formulas: [
                { label: "Tip", expression: "tip = bill × tip % ÷ 100" },
                { label: "Per person", expression: "each person pays = (bill + tip) ÷ people" },
            ],
            variables: [],
            example: {
                scenario: "An $84.50 bill, an 18% tip, split three ways.",
                steps: [
                    `Tip = $84.50 × 18 ÷ 100 = ${usd(tip)}.`,
                    `Total = $84.50 + ${usd(tip)} = ${usd(total)}.`,
                    `Each person pays ${usd(total)} ÷ 3 = ${usd(total / 3)} (rounded to the cent).`,
                ],
                result: `Each of the three pays ${usd(total / 3)}.`,
            },
            notes: [
                "The tip is calculated on the amount you enter. Decide whether that amount includes tax.",
                "Per-person amounts are rounded to the cent for display, so the shares can differ from the total by a cent.",
            ],
        };
    },
};

const allMethods: Record<string, () => CalculationMethodData> = { ...methods, ...batch2Methods, ...batch2bMethods, ...batch3Methods };

export function getCalculationMethod(path: string): CalculationMethodData | null {
    return allMethods[path]?.() ?? null;
}

/** Paths that currently have a verified calculation-method section. */
export const calculationMethodPaths = Object.keys(allMethods);
