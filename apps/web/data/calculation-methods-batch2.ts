// Calculation methods, Phase 4 Batch 2 (server-only). Same rules as calculation-methods.ts:
// formulas transcribed from the code each calculator runs (source cited per entry), worked
// examples computed by that code at build time. Where the formula lives inside a client
// component (which the server cannot import), the exact expression is restated and cited.
import { countBusinessDays, calculateTimeDifference, parseClockTime, shiftDate } from "@workspace/date-time-engines";
import {
    calculate401k,
    calculateCapitalGainsTax,
    calculateEstateTax,
    calculateFV,
    calculateIncomeTax,
    calculateLoanPayoff,
    calculateRothIra,
    calculateStudentLoan,
} from "@workspace/financial-engines";
import { calculateBMI, calculateMacros, MACRO_PRESETS } from "@workspace/health-fitness-engines";
import { calculateSpeed } from "@workspace/physics-engines";
import { daysBetween } from "@/lib/date-utils";
import { aprWithFee, monthlyPayment } from "@/lib/loan";
import { estimateDueDate } from "@/lib/pregnancy";
import { timecardTotals } from "@/lib/timecard";
import { convert, UNIT_CATEGORIES } from "@/lib/units";
import type { CalculationMethodData } from "./calculation-methods";

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });
const num = (n: number, d = 2) => n.toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: 0 });
const longDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
const localLong = (d: Date) => d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
const mmss = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.round(seconds % 60)).padStart(2, "0")}`;

const HEALTH_NOTE = "This is a general estimate, not a diagnosis or medical advice. Discuss your results with a qualified healthcare professional before acting on them.";

export const batch2Methods: Record<string, () => CalculationMethodData> = {
    // packages/financial-engines/src/capital-gains-tax-calculator.ts
    "/tools/capital-gains-tax-calculator": () => {
        const r = calculateCapitalGainsTax({ taxYear: 2026, filingStatus: "married_filing_jointly", costBasis: 40000, salePrice: 100000, longTerm: true, otherIncome: 110000 });
        const ordinaryTaxable = 110000 - 32200;
        return {
            title: "How capital gains tax is calculated",
            intro: "The calculator works out your gain, then follows the IRS Qualified Dividends and Capital Gain Tax Worksheet: long-term gains sit on top of your other taxable income and each part is taxed at the rate for the range it falls in. Short-term gains are simply added to ordinary income.",
            formulas: [
                { label: "Capital gain", expression: "gain = sale price − selling costs − cost basis (− home exclusion)" },
                { label: "Long-term gain at 0%", expression: "at0 = min(gain, max(0, 0% limit − other taxable income))" },
                { label: "Long-term gain at 15% and 20%", expression: "at15 = min(gain − at0, max(0, 15% limit − other taxable income − at0));  at20 = the rest" },
                { label: "Net investment income tax", expression: "NIIT = 3.8% × min(gain, MAGI − $200,000 / $250,000 joint / $125,000 separate)" },
                { label: "Tax on the gain", expression: "tax with the sale − tax without the sale + NIIT + state rate × taxable gain" },
            ],
            variables: [
                { symbol: "other taxable income", meaning: "Other income minus pre-tax deductions and the standard deduction" },
                { symbol: "0% / 15% limit", meaning: "IRS maximum zero-rate and 15%-rate amounts for the year and filing status" },
            ],
            example: {
                scenario: "Married couple filing jointly in 2026: $110,000 of wages and a $60,000 long-term gain on stock bought for $40,000 and sold for $100,000.",
                steps: [
                    `Other taxable income = $110,000 − $32,200 standard deduction = ${usd(ordinaryTaxable)}.`,
                    `0% applies up to $98,900 of taxable income, so ${usd(r.taxedAt0)} of the gain is taxed at 0%.`,
                    `The remaining ${usd(r.taxedAt15)} is under the $613,700 limit, so it is taxed at 15% = ${usd(r.federalTax)}.`,
                    `MAGI of $170,000 is below $250,000, so NIIT = ${usd(r.niit)}.`,
                ],
                result: `Federal tax on the $60,000 gain ≈ ${usd(r.totalTax)}, an effective rate of ${num(r.effectiveRate, 1)}%.`,
            },
            notes: [
                "Assumes the standard deduction and that this is your only capital gain or loss for the year.",
                "Unrecaptured section 1250 gain (25%), collectibles (28%), qualified small business stock and AMT are not modeled.",
                "Thresholds come from IRS Rev. Proc. 2025-32 (2026) and Rev. Proc. 2026-35 (2027).",
            ],
        };
    },

    // packages/financial-engines/src/income-tax-calculator.ts
    "/tools/income-tax-calculator": () => {
        const r = calculateIncomeTax({ taxYear: 2027, filingStatus: "single", grossIncome: 85000 });
        const [b10, b12, b22] = r.brackets;
        return {
            title: "How federal income tax is calculated",
            intro: "The calculator follows the order of Form 1040: income minus pre-tax deductions gives adjusted gross income (AGI), minus the larger of the standard or itemized deduction (plus the senior deduction) gives taxable income, and each slice of taxable income is taxed at its bracket's rate. Credits are subtracted last.",
            formulas: [
                { label: "Adjusted gross income", expression: "AGI = income − pre-tax deductions" },
                { label: "Taxable income", expression: "taxable = max(0, AGI − max(standard, itemized) − senior deduction)" },
                { label: "Tax before credits", expression: "tax = Σ rate_i × (taxable income that falls inside bracket i)" },
                { label: "Child tax credit", expression: "credit = children × per-child amount − $50 per $1,000 of AGI over $200,000 ($400,000 joint)" },
                { label: "Effective rate", expression: "effective % = total tax ÷ income × 100" },
            ],
            variables: [
                { symbol: "standard", meaning: "Standard deduction for the filing status, plus $1,700 or $2,100 for each filer who is 65+ or blind (2027)" },
                { symbol: "senior deduction", meaning: "$6,000 per filer age 65+, reduced by 6% of AGI over $75,000 ($150,000 joint)" },
            ],
            example: {
                scenario: "Single filer, $85,000 of wages in 2027, no pre-tax deductions or children.",
                steps: [
                    `Taxable income = $85,000 − ${usd(r.standardDeduction)} standard deduction = ${usd(r.taxableIncome)}.`,
                    `10% of the first ${usd(b10!.taxedAmount)} = ${usd(b10!.tax)}.`,
                    `12% of the next ${usd(b12!.taxedAmount)} = ${usd(b12!.tax)}.`,
                    `22% of the remaining ${usd(b22!.taxedAmount)} = ${usd(b22!.tax)}.`,
                ],
                result: `Federal income tax ≈ ${usd(r.totalTax)} in the ${num(r.marginalRate)}% bracket, an effective rate of ${num(r.effectiveRate, 1)}%.`,
            },
            notes: [
                "All income is taxed at ordinary rates. Long-term capital gains and qualified dividends, which have their own 0/15/20% rates, are not modeled separately.",
                "FICA, self-employment tax, state tax, the earned income credit and other credits are not included.",
                "2027 figures come from IRS Rev. Proc. 2026-35, and 2026 figures from Rev. Proc. 2025-32.",
            ],
        };
    },
    // packages/financial-engines/src/retirement-401k-calculator.ts
    "/tools/401k-retirement-calculator": () => {
        const r = calculate401k({ currentAge: 30, retirementAge: 65, lifeExpectancy: 90, currentBalance: 10000, annualSalary: 60000, contributionPercent: 6, employerMatchPercent: 50, employerMatchLimit: 6, annualReturnRate: 7, salaryIncreaseRate: 2, inflationRate: 2.5 });
        return {
            title: "How the 401(k) projection is calculated",
            intro: "The calculator simulates every month until retirement: it adds a month of investment growth, then your contribution and your employer's match. Your salary rises once a year by the increase you enter.",
            formulas: [
                { label: "Your contribution each month", expression: "employee = (salary ÷ 12) × contribution %" },
                { label: "Employer match each month", expression: "match = (salary ÷ 12) × min(contribution %, match limit %) × match rate %" },
                { label: "Balance each month", expression: "Bₘ = Bₘ₋₁ × (1 + return ÷ 12) + employee + match" },
                { label: "Estimated monthly income in retirement", expression: "income = B × j ÷ (1 − (1 + j)⁻ᵏ),  j = 4% ÷ 12" },
                { label: "Today's dollars", expression: "real value = B ÷ (1 + inflation ÷ 12)ᵐᵒⁿᵗʰˢ" },
            ],
            variables: [
                { symbol: "B", meaning: "Balance at retirement" },
                { symbol: "k", meaning: "Months of retirement: (life expectancy − retirement age) × 12, with a minimum of 15 years" },
                { symbol: "match limit %", meaning: "The share of salary your employer matches up to (for example 6%)" },
            ],
            example: {
                scenario: "Age 30, retiring at 65. $10,000 already saved, a $60,000 salary rising 2% a year, contributing 6% with a 50% match on up to 6%, a 7% annual return and 2.5% inflation.",
                steps: [
                    "First month: you contribute $60,000 ÷ 12 × 6% = $300.00 and your employer adds $5,000 × 6% × 50% = $150.00.",
                    `Over 35 years your contributions and match total ${usd(r.totalContributions)}, and investment growth adds ${usd(r.totalInterest)}.`,
                    `The projected balance at 65 is ${usd(r.finalBalance)}, or ${usd(r.finalBalanceInflationAdjusted)} in today's dollars.`,
                    `Drawn down over 25 years at an assumed 4% return, that supports about ${usd(r.monthlyRetirementIncome)} a month (${usd(r.monthlyRetirementIncomeInflationAdjusted)} in today's dollars).`,
                ],
                result: `Projected balance at 65: ${usd(r.finalBalance)}.`,
            },
            notes: [
                "Contributions are not capped at the IRS annual 401(k) limit, and catch-up contributions are not modelled. Check that your contribution rate stays within the current limit.",
                "Returns are constant and compounded monthly. Real market returns vary and can be negative.",
                "Taxes on withdrawals, fees, vesting schedules and early-withdrawal penalties are not included.",
                "The retirement income figure assumes a fixed 4% return after retirement and a balance that runs out at the end of the period.",
            ],
        };
    },

    // packages/financial-engines/src/roth-ira-calculator.ts
    "/tools/roth-ira-calculator": () => {
        const r = calculateRothIra({ currentAge: 30, retirementAge: 65, startingBalance: 5000, annualContribution: 7000, expectedReturn: 7, marginalTaxRate: 22 });
        return {
            title: "How the Roth IRA projection is calculated",
            intro: "The calculator works year by year. Each year it adds one year of growth on the existing balance, then adds that year's contribution.",
            formulas: [
                { label: "Balance each year", expression: "Bᵧ = Bᵧ₋₁ × (1 + r) + C" },
                { label: "Estimated tax saving", expression: "tax saving = total growth × tax rate at retirement" },
            ],
            variables: [
                { symbol: "r", meaning: "Expected annual return" },
                { symbol: "C", meaning: "Annual contribution (added at the end of each year)" },
                { symbol: "total growth", meaning: "Balance at retirement minus everything you contributed" },
            ],
            example: {
                scenario: "Age 30, retiring at 65, with $5,000 already invested, $7,000 added each year, a 7% return and a 22% expected tax rate in retirement.",
                steps: [
                    "Year 1: $5,000 × 7% = $350 of growth, so the balance is $5,000 + $350 + $7,000 = $12,350.",
                    `After 35 years you have contributed ${usd(r.totalContributions)} and the investments have grown by ${usd(r.totalInterest)}.`,
                    `Because qualified Roth withdrawals are tax-free, the calculator estimates the tax you avoid on that growth: ${usd(r.totalInterest)} × 22% = ${usd(r.taxSavings)}.`,
                ],
                result: `Projected balance at 65: ${usd(r.totalBalance)}.`,
            },
            notes: [
                "Annual contribution limits and income eligibility limits are not checked. Confirm your contribution is allowed for the year.",
                "Returns are constant and compounded once a year. Real returns vary.",
                "The tax saving is a simple comparison using one tax rate. It is not a full Roth-versus-traditional analysis, and withdrawals must meet the qualified-distribution rules to be tax-free.",
            ],
        };
    },

    // packages/financial-engines/src/estate-tax-calculator.ts
    "/tools/estate-tax-calculator": () => {
        const r = calculateEstateTax({ realEstate: 6000000, investments: 9000000, cashAndSavings: 1000000, vehiclesAndProperty: 200000, retirementPlans: 500000, lifeInsurance: 300000, otherAssets: 0, debts: 300000, funeralAndAdminExpenses: 100000, charitableDeductions: 100000, stateEstateTax: 0, spousalDeduction: 0, lifetimeExemptionUsed: 0, year: "2026" });
        return {
            title: "How the federal estate tax estimate is calculated",
            intro: "The calculator totals the estate, subtracts deductions, then applies the federal estate tax to the part of the net estate above the exemption that remains after lifetime gifts.",
            formulas: [
                { label: "Net estate", expression: "net = gross assets − (debts + funeral and administration costs + charity + state estate tax + spousal deduction)" },
                { label: "Taxable estate", expression: "taxable = max(0, net − (exemption − lifetime exemption used))" },
                { label: "Federal estate tax", expression: "tax = taxable × 40%" },
            ],
            variables: [
                { symbol: "exemption", meaning: "Basic exclusion amount for the selected year: $12.92M (2023), $13.61M (2024), $13.99M (2025), $15M (2026)" },
                { symbol: "40%", meaning: "The top federal estate tax rate, which applies to amounts above the exemption" },
            ],
            example: {
                scenario: "A 2026 estate with $17,000,000 of assets, $500,000 of debts, final expenses and charitable gifts, and no lifetime exemption used.",
                steps: [
                    `Net estate = ${usd(r.grossEstateValue)} − ${usd(r.totalDeductions)} = ${usd(r.netEstateValue)}.`,
                    `Taxable estate = ${usd(r.netEstateValue)} − ${usd(r.remainingExemption)} = ${usd(r.taxableEstate)}.`,
                    `Tax = ${usd(r.taxableEstate)} × 40% = ${usd(r.federalTax)}.`,
                ],
                result: `Estimated federal estate tax: ${usd(r.federalTax)}; ${usd(r.inheritanceAmount)} passes to heirs before any state tax.`,
            },
            notes: [
                "Federal estate tax only. Some states have their own estate or inheritance tax with lower thresholds.",
                "Portability of a deceased spouse's unused exemption, trusts and valuation discounts are not modelled.",
                "Estate planning involves legal and tax rules beyond this estimate. Consult an estate attorney or tax professional.",
            ],
        };
    },

    // packages/financial-engines/src/finance-calculator.ts
    "/tools/finance-calculator": () => {
        const fv = calculateFV(10, 5, -1000, -100, "END");
        const fvBegin = calculateFV(10, 5, -1000, -100, "BEGIN");
        return {
            title: "How the time value of money calculator works",
            intro: "The calculator solves the standard time-value-of-money equation for whichever value you choose: N, I/Y, PV, PMT or FV. Money you pay out is entered as a negative number and money you receive as positive, the same convention financial calculators use.",
            formulas: [
                { label: "TVM equation (solved for FV)", expression: "FV = −[PV(1 + r)ᴺ + PMT × ((1 + r)ᴺ − 1) ÷ r × (1 + r × t)]" },
                { label: "Interest rate (I/Y)", expression: "No closed form: solved numerically with Newton's method" },
            ],
            variables: [
                { symbol: "N", meaning: "Number of periods" },
                { symbol: "r", meaning: "Interest rate per period (I/Y ÷ 100)" },
                { symbol: "PV, PMT, FV", meaning: "Present value, payment each period, future value (cash out is negative)" },
                { symbol: "t", meaning: "0 when payments are at the end of each period, 1 when they are at the beginning" },
            ],
            example: {
                scenario: "You invest $1,000 now and $100 at the end of each year for 10 years at 5% a year: N = 10, I/Y = 5, PV = −1,000, PMT = −100.",
                steps: [
                    "1.05¹⁰ ≈ 1.628895.",
                    "$1,000 grows to 1,000 × 1.628895 ≈ $1,628.89.",
                    "The ten $100 payments grow to 100 × (1.628895 − 1) ÷ 0.05 ≈ $1,257.79.",
                    `FV = ${usd(fv)}. With payments at the beginning of each year it is ${usd(fvBegin)}.`,
                ],
                result: `Future value: ${usd(fv)}.`,
            },
            notes: [
                "I/Y is applied once per period. If N counts months, enter the monthly rate (for example 6% a year → 0.5).",
                "A sign error, such as entering every value as positive, can produce no solution or a meaningless result.",
                "The rate and payment are assumed to be constant across all periods.",
            ],
        };
    },

    // packages/financial-engines/src/student-loan-calculator.ts (calculateStudentLoan)
    "/tools/student-loan-calculator": () => {
        const r = calculateStudentLoan({ loanAmount: 30000, interestRate: 5.5, loanTermYears: 10, extraPayment: 100 });
        return {
            title: "How the student loan payment is calculated",
            intro: "The required payment uses the standard fixed-rate loan formula. The calculator then repays the loan month by month with your extra payment added, and compares the result with the standard schedule.",
            formulas: [
                { label: "Required monthly payment", expression: "M = i × P ÷ (1 − (1 + i)⁻ⁿ)" },
                { label: "Each month with an extra payment", expression: "interest = balance × i;  principal = M + extra − interest" },
            ],
            variables: [
                { symbol: "P", meaning: "Loan amount" },
                { symbol: "i", meaning: "Monthly interest rate (annual rate ÷ 12)" },
                { symbol: "n", meaning: "Term in months" },
            ],
            example: {
                scenario: "A $30,000 loan at 5.5% over 10 years, with an extra $100 a month.",
                steps: [
                    `Required payment M = ${usd(r.monthlyPayment)}; with the extra amount you pay ${usd(r.actualMonthlyPayment)}.`,
                    `Paying the extra $100 clears the loan ${r.monthsSaved} months early.`,
                    `Total interest falls to ${usd(r.totalInterest)}, saving ${usd(r.interestSaved)}.`,
                ],
                result: `Interest saved by paying $100 extra: ${usd(r.interestSaved)}.`,
            },
            notes: [
                "The rate is fixed. Income-driven repayment plans, forgiveness, deferment and capitalised interest are not modelled.",
                "Make sure your servicer applies extra payments to principal.",
            ],
        };
    },

    // packages/financial-engines/src/student-loan-calculator.ts (calculateLoanPayoff)
    "/tools/student-loan-repayment-calculator": () => {
        const r = calculateLoanPayoff({ balance: 28000, rate: 6.2, monthlyPayment: 400 });
        return {
            title: "How the payoff timeline is calculated",
            intro: "Starting from your balance, the calculator charges one month of interest, applies your payment and repeats until the balance reaches zero.",
            formulas: [
                { label: "Each month", expression: "interest = balance × (rate ÷ 12);  balance = balance − (payment − interest)" },
                { label: "The loan can only be repaid if", expression: "payment > balance × (rate ÷ 12)" },
            ],
            variables: [],
            example: {
                scenario: "A $28,000 balance at 6.2% with a $400 monthly budget.",
                steps: [
                    "First month: interest = $28,000 × 0.062 ÷ 12 ≈ $144.67, so $255.33 of the $400 reduces the balance.",
                    `Repeating this, the balance reaches zero after ${r.months} months (${num(r.months / 12, 1)} years).`,
                    `Total interest paid: ${usd(r.totalInterest)}; total repaid: ${usd(r.totalPaid)}.`,
                ],
                result: `Paid off in ${r.months} months.`,
            },
            notes: [
                "If the payment does not cover the first month's interest, the balance never falls and the calculator says the loan can't be repaid at that budget.",
                "The rate stays fixed and no fees, forgiveness or plan changes are included.",
            ],
        };
    },

    // apps/web/lib/loan.ts (monthlyPayment, aprWithFee)
    "/tools/personal-loan-calculator": () => {
        const payment = monthlyPayment(15000, 11.5, 48);
        const apr = aprWithFee(15000, 11.5, 48, 5);
        return {
            title: "How the payment and true APR are calculated",
            intro: "The payment uses the standard fixed-rate loan formula on the full loan amount. If an origination fee is taken out of the money you receive, the calculator also finds the true APR: the rate at which your payments repay only the cash you actually got.",
            formulas: [
                { label: "Monthly payment", expression: "M = P × i ÷ (1 − (1 + i)⁻ⁿ)" },
                { label: "True APR with a fee", expression: "find a such that M × (1 − (1 + a ÷ 12)⁻ⁿ) ÷ (a ÷ 12) = P × (1 − fee %)" },
            ],
            variables: [
                { symbol: "P", meaning: "Loan amount" },
                { symbol: "i", meaning: "Monthly interest rate" },
                { symbol: "n", meaning: "Term in months" },
                { symbol: "a", meaning: "True APR, found by repeated halving (bisection)" },
            ],
            example: {
                scenario: "A $15,000 loan at 11.5% for 48 months with a 5% origination fee taken from the proceeds.",
                steps: [
                    `Monthly payment = ${usd(payment)}.`,
                    "The fee is $750, so you receive $14,250 but repay the full $15,000 plus interest.",
                    `The rate at which ${usd(payment)} a month repays $14,250 over 48 months is ${num(apr)}%.`,
                ],
                result: `Payment ${usd(payment)}; true APR ${num(apr)}% (versus the 11.5% interest rate).`,
            },
            notes: [
                "Lenders' quoted APRs follow regulatory rules and can include other charges; use the lender's disclosure as the final figure.",
                "The rate is fixed and payments are monthly.",
            ],
        };
    },

    // apps/web/components/calculators/HourlyToSalaryCalculator.tsx (periodsPerYear)
    "/tools/hourly-to-salary-calculator": () => {
        const annual = 25 * 40 * 52;
        return {
            title: "How pay is converted between periods",
            intro: "The calculator first turns the amount you enter into an annual figure, then divides that by the number of pay periods in a year for every other frequency.",
            formulas: [
                { label: "Annual pay", expression: "annual = amount × periods per year" },
                { label: "Periods per year", expression: "hourly: hours/week × weeks;  daily: days/week × weeks;  weekly: weeks;  biweekly: weeks ÷ 2;  semimonthly: 24;  monthly: 12" },
            ],
            variables: [{ symbol: "weeks", meaning: "Paid weeks per year (52 minus any unpaid weeks off)" }],
            example: {
                scenario: "$25 an hour, 40 hours a week, 52 paid weeks a year.",
                steps: [
                    `Annual = $25 × 40 × 52 = ${usd(annual)}.`,
                    `Monthly = ${usd(annual)} ÷ 12 = ${usd(annual / 12)}; semimonthly = ÷ 24 = ${usd(annual / 24)}.`,
                    `Biweekly = ${usd(annual)} ÷ 26 = ${usd(annual / 26)}; weekly = ${usd(annual / 52)}.`,
                ],
                result: `$25 an hour is ${usd(annual)} a year on this schedule.`,
            },
            notes: [
                "These are gross (before-tax) amounts. Use the salary calculator for take-home pay.",
                "Overtime, bonuses and unpaid leave beyond the weeks you enter are not included.",
            ],
        };
    },

    // packages/health-fitness-engines/src/macros.ts (calorie target from calories.ts)
    "/tools/macro-calculator": () => {
        const r = calculateMacros({ weight: 175, height: 70, age: 30, gender: "male", activityLevel: "moderate", unit: "imperial", goal: "lose", split: MACRO_PRESETS.high_protein });
        return {
            title: "How your macros are calculated",
            intro: "The calculator estimates your daily calorie needs, adjusts them for your goal, then splits those calories between protein, carbohydrates and fat and converts each share to grams.",
            formulas: [
                { label: "BMR (Mifflin-St Jeor)", expression: "BMR = 10 × kg + 6.25 × cm − 5 × age + 5 (men) or − 161 (women)" },
                { label: "Calorie target", expression: "target = BMR × activity factor ± goal adjustment (−500, −250, 0, +250 or +500 kcal)" },
                { label: "Grams of each macro", expression: "protein g = target × protein % ÷ 4;  carbs g = target × carbs % ÷ 4;  fat g = target × fat % ÷ 9" },
            ],
            variables: [
                { symbol: "activity factor", meaning: "1.2 sedentary, 1.375 light, 1.55 moderate, 1.725 active, 1.9 very active" },
                { symbol: "4 / 4 / 9", meaning: "Calories per gram of protein, carbohydrate and fat (Atwater factors)" },
            ],
            example: {
                scenario: "Man, 30 years, 175 lb, 5 ft 10 in, moderately active, losing 1 lb a week on a high-protein 40/30/30 split.",
                steps: [
                    `BMR ≈ ${num(r.bmr, 0)} kcal; × 1.55 activity = ${num(r.tdee, 0)} kcal maintenance.`,
                    `Target = ${num(r.tdee, 0)} − 500 = ${num(r.calories, 0)} kcal.`,
                    `Protein = ${num(r.calories, 0)} × 40% ÷ 4 = ${r.protein} g; carbs = × 30% ÷ 4 = ${r.carbs} g.`,
                    `Fat = ${num(r.calories, 0)} × 30% ÷ 9 = ${r.fat} g.`,
                ],
                result: `${r.protein} g protein, ${r.carbs} g carbs and ${r.fat} g fat a day (${r.proteinPerKg} g protein per kg of body weight).`,
            },
            notes: [
                "Weight-loss targets never go below 1,200 kcal for women or 1,500 kcal for men.",
                "Mifflin-St Jeor is usually within about 10% of measured metabolic rate for most adults; adjust after 2–3 weeks based on your actual weight trend.",
                HEALTH_NOTE,
            ],
        };
    },

    // packages/health-fitness-engines/src/bmi.ts
    "/tools/bmi-calculator": () => {
        const m = calculateBMI({ weight: 70, height: 175, unit: "metric" });
        const im = calculateBMI({ weight: 154, height: 69, unit: "imperial" });
        return {
            title: "How BMI is calculated",
            intro: "Body mass index compares weight with height. The calculator uses the standard formula and the adult BMI categories used by the World Health Organization and the CDC.",
            formulas: [
                { label: "Metric", expression: "BMI = weight (kg) ÷ height (m)²" },
                { label: "Imperial", expression: "BMI = 703 × weight (lb) ÷ height (in)²" },
                { label: "Categories (adults)", expression: "under 18.5 underweight · 18.5–24.9 healthy · 25–29.9 overweight · 30 and over obesity" },
            ],
            variables: [],
            example: {
                scenario: "An adult who weighs 70 kg and is 175 cm tall, and one who weighs 154 lb and is 5 ft 9 in (69 in).",
                steps: [
                    `70 ÷ 1.75² = 70 ÷ 3.0625 = ${m.bmi} (${m.category.toLowerCase()}).`,
                    `703 × 154 ÷ 69² = ${im.bmi} (${im.category.toLowerCase()}).`,
                    `At 175 cm, the 18.5–24.9 range corresponds to ${m.healthyWeightRange[0]}–${m.healthyWeightRange[1]} kg.`,
                ],
                result: `BMI ${m.bmi}: ${m.category.toLowerCase()}.`,
            },
            notes: [
                "BMI doesn't distinguish muscle from fat or show where fat is stored, so it can misclassify very muscular people and some older adults.",
                "The adult categories don't apply to children and teens (who use age- and sex-specific percentiles) or during pregnancy.",
                "BMI is rounded to one decimal place.",
                HEALTH_NOTE,
            ],
        };
    },

    // apps/web/components/calculators/PaceCalculator.tsx (KM_PER_MI = 1.609344)
    "/tools/pace-calculator": () => {
        const perKm = (50 * 60) / 10;
        return {
            title: "How pace is calculated",
            intro: "Pace is time per unit of distance, the inverse of speed. Any two of pace, distance and finish time give the third.",
            formulas: [
                { label: "Pace", expression: "pace = time ÷ distance" },
                { label: "Finish time", expression: "time = pace × distance" },
                { label: "Kilometres and miles", expression: "1 mile = 1.609344 km, so pace per mile = pace per km × 1.609344" },
            ],
            variables: [],
            example: {
                scenario: "A 10 km run finished in 50 minutes.",
                steps: [
                    `Pace = 3,000 seconds ÷ 10 km = ${perKm} seconds = ${mmss(perKm)} per km.`,
                    `Per mile: ${perKm} × 1.609344 ≈ ${num(perKm * 1.609344, 1)} seconds = ${mmss(perKm * 1.609344)} per mile.`,
                    `At that pace a half marathon (21.0975 km) takes about ${Math.floor((perKm * 21.0975) / 3600)}:${mmss((perKm * 21.0975) % 3600).padStart(5, "0")}.`,
                ],
                result: `${mmss(perKm)} per km (${mmss(perKm * 1.609344)} per mile).`,
            },
            notes: [
                "Times are rounded to the nearest second for display.",
                "An even pace is assumed. Hills, wind, heat and fatigue change real race times.",
            ],
        };
    },

    // apps/web/lib/pregnancy.ts (estimateDueDate)
    "/tools/pregnancy-due-date-calculator": () => {
        const lmp = estimateDueDate("lmp", "2026-01-01", 28)!;
        const lmp30 = estimateDueDate("lmp", "2026-01-01", 30)!;
        const conception = estimateDueDate("conception", "2026-01-15")!;
        const ivf5 = estimateDueDate("ivf5", "2026-01-20")!;
        return {
            title: "How the due date is estimated",
            intro: "The estimate follows Naegele's rule: a pregnancy is dated as 280 days (40 weeks) from the first day of the last menstrual period, adjusted for cycle length. Other starting points use fixed offsets.",
            formulas: [
                { label: "From the last period", expression: "due date = first day of last period + 280 days + (cycle length − 28 days)" },
                { label: "From conception", expression: "due date = conception date + 266 days" },
                { label: "From an IVF transfer", expression: "day-3 transfer + 263 days;  day-5 transfer + 261 days" },
            ],
            variables: [],
            example: {
                scenario: "A last period that started on January 1, 2026.",
                steps: [
                    `With a 28-day cycle: January 1 + 280 days = ${longDate(lmp)}.`,
                    `With a 30-day cycle, two days are added: ${longDate(lmp30)}.`,
                    `From a conception date of January 15, 2026: + 266 days = ${longDate(conception)}.`,
                    `From a day-5 embryo transfer on January 20, 2026: + 261 days = ${longDate(ivf5)}.`,
                ],
                result: `Estimated due date: ${longDate(lmp)}.`,
            },
            notes: [
                "A due date is an estimate. Most babies are born in the weeks around it rather than on the day.",
                "An early ultrasound dating scan is more accurate than period-based dating and may change the date your care team uses.",
                HEALTH_NOTE,
            ],
        };
    },

    // packages/physics-engines/src/speed.ts
    "/tools/speed-calculator": () => {
        const s = calculateSpeed(150, "km", 2, "hours");
        return {
            title: "How speed, distance and time are calculated",
            intro: "Speed is distance divided by time. The calculator converts every input to metres and seconds, solves the equation, then converts the answer to each unit.",
            formulas: [
                { label: "Average speed", expression: "speed = distance ÷ time" },
                { label: "Distance and time", expression: "distance = speed × time;  time = distance ÷ speed" },
                { label: "Conversion factors used", expression: "1 km = 1,000 m;  1 mile = 1,609.34 m;  1 ft = 0.3048 m;  1 m/s = 3.6 km/h = 2.23694 mph = 1.94384 knots" },
            ],
            variables: [],
            example: {
                scenario: "A 150 km trip that takes 2 hours.",
                steps: [
                    "150,000 m ÷ 7,200 s = 20.83 m/s.",
                    `20.83 m/s × 3.6 = ${num(s["km/h"])} km/h.`,
                    `In other units: ${num(s.mph)} mph, ${num(s.knots)} knots.`,
                ],
                result: `Average speed: ${num(s["km/h"])} km/h (${num(s.mph)} mph).`,
            },
            notes: [
                "The result is an average over the whole trip, not the speed at any particular moment.",
                "The mile factor is rounded to 1,609.34 m, so mile-based results can differ from the exact definition (1,609.344 m) in the fourth significant figure.",
            ],
        };
    },

    // apps/web/lib/units.ts (convert)
    "/tools/unit-converter": () => {
        const length = UNIT_CATEGORIES.find((c) => c.id === "length")!;
        const u = (id: string) => length.units.find((x) => x.id === id)!;
        const km = convert(3.5, u("mi"), u("km"));
        return {
            title: "How unit conversion works",
            intro: "Every unit is stored as a factor relative to one base unit per category (metres for length, for example). A conversion multiplies by the starting unit's factor and divides by the target unit's factor.",
            formulas: [{ label: "Conversion", expression: "result = value × factor(from) ÷ factor(to)" }],
            variables: [{ symbol: "factor", meaning: "How many base units one of this unit equals; exact SI definitions are used where they exist (1 mile = 1,609.344 m)" }],
            example: {
                scenario: "Converting 3.5 miles to kilometres.",
                steps: [
                    "Factor for miles = 1,609.344 m; factor for kilometres = 1,000 m.",
                    `3.5 × 1,609.344 ÷ 1,000 = ${num(km, 6)} km.`,
                ],
                result: `3.5 miles = ${num(km, 6)} km.`,
            },
            notes: [
                "Results are shown with limited significant figures; round to suit the precision of your original measurement.",
                "Data units follow the units listed in the calculator; check whether you need decimal (kB = 1,000 bytes) or binary (KiB = 1,024 bytes) units.",
            ],
        };
    },

    // apps/web/components/calculators/FinalGradeCalculator.tsx (requiredFinal)
    "/tools/final-grade-calculator": () => {
        const needed = (current: number, target: number, w: number) => (target - current * (1 - w / 100)) / (w / 100);
        return {
            title: "How the required final exam score is calculated",
            intro: "Your final grade is a weighted average of your current grade and your final exam. The calculator rearranges that average to find the exam score that produces your target.",
            formulas: [
                { label: "Final grade", expression: "final grade = current × (1 − w) + exam × w" },
                { label: "Required exam score", expression: "exam = (target − current × (1 − w)) ÷ w" },
            ],
            variables: [{ symbol: "w", meaning: "Weight of the final exam as a decimal (25% = 0.25)" }],
            example: {
                scenario: "A current grade of 85% and a final exam worth 25% of the course.",
                steps: [
                    `For an 88% overall: (88 − 85 × 0.75) ÷ 0.25 = (88 − 63.75) ÷ 0.25 = ${num(needed(85, 88, 25))}%.`,
                    `For a 90% overall: (90 − 63.75) ÷ 0.25 = ${num(needed(85, 90, 25))}%, which is above 100%, so it isn't reachable without extra credit.`,
                ],
                result: `You need ${num(needed(85, 88, 25))}% on the final to finish with 88%.`,
            },
            notes: [
                "Assumes your current grade already reflects everything except the final, weighted correctly.",
                "Schools that use points, drop the lowest score or curve grades may calculate differently; check your syllabus.",
            ],
        };
    },

    // packages/date-time-engines/src/business-days.ts
    "/tools/business-days-calculator": () => {
        const withHolidays = countBusinessDays("2026-11-23", "2026-11-27", { excludeUsHolidays: true })!;
        const without = countBusinessDays("2026-11-23", "2026-11-27", { excludeUsHolidays: false })!;
        return {
            title: "How business days are counted",
            intro: "The calculator walks through each calendar day in the range and counts Monday to Friday, optionally skipping US federal holidays.",
            formulas: [
                { label: "Business days", expression: "count of days in the range that are Monday–Friday and not an excluded holiday" },
                { label: "Holidays (optional)", expression: "the 11 US federal holidays, on their observed dates: Saturday → previous Friday, Sunday → following Monday" },
            ],
            variables: [],
            example: {
                scenario: "Monday, November 23 to Friday, November 27, 2026, counting both dates.",
                steps: [
                    `Weekdays in the range: ${without.businessDays}.`,
                    "Thursday, November 26 is Thanksgiving Day, a federal holiday.",
                    `With federal holidays excluded: ${withHolidays.businessDays} business days.`,
                ],
                result: `${withHolidays.businessDays} business days (${without.businessDays} if holidays are not excluded).`,
            },
            notes: [
                "Choose whether the start and end dates count. Many deadlines exclude the start date.",
                "Only US federal holidays are built in (2021–2099). State, bank and company holidays aren't, and private employers don't have to observe federal holidays.",
                "Dates are whole calendar days, so time zones don't affect the count.",
            ],
        };
    },

    // apps/web/lib/date-utils.ts (daysBetween) as used by DaysUntilCalculator.tsx
    "/tools/days-until-calculator": () => {
        const days = daysBetween("2026-11-25", "2026-12-25")!;
        return {
            title: "How the countdown is calculated",
            intro: "The calculator counts whole calendar days between today, in your own time zone, and the target date.",
            formulas: [
                { label: "Days until", expression: "days = target date − today (in whole days)" },
                { label: "Counting the target day", expression: "if “include the target day” is on: days + 1" },
            ],
            variables: [],
            example: {
                scenario: "Counting from November 25, 2026 to Christmas Day, December 25, 2026.",
                steps: [
                    `December 25 − November 25 = ${days} days (5 remaining in November + 25 in December).`,
                    `Including Christmas Day itself in the count gives ${days + 1}.`,
                ],
                result: `${days} days until Christmas.`,
            },
            notes: [
                "“Today” comes from your device's date and time zone, so the count changes at your local midnight.",
                "For a date in the past, the calculator shows the number of days since it.",
            ],
        };
    },

    // packages/date-time-engines/src/date.ts (shiftDate → date-fns add/sub)
    "/tools/date-calculator": () => {
        const endOfMonth = shiftDate(new Date(2026, 0, 31), { years: 0, months: 1, weeks: 0, days: 0 }, "add");
        const plus90 = shiftDate(new Date(2026, 2, 15), { years: 0, months: 0, weeks: 0, days: 90 }, "add");
        return {
            title: "How dates are added and subtracted",
            intro: "The calculator moves a date by calendar units: years and months first, then weeks and days.",
            formulas: [
                { label: "Adding time", expression: "result = date + years + months, then + weeks × 7 + days" },
                { label: "Month ends", expression: "if the day doesn't exist in the new month, the last day of that month is used" },
            ],
            variables: [],
            example: {
                scenario: "Adding one month to January 31, 2026, and 90 days to March 15, 2026.",
                steps: [
                    `January 31 + 1 month: February has no 31st, so the result is ${localLong(endOfMonth)}.`,
                    `March 15 + 90 days: 16 days left in March + 30 in April + 31 in May = 77, and 13 more lands on ${localLong(plus90)}.`,
                ],
                result: `March 15, 2026 + 90 days = ${localLong(plus90)}.`,
            },
            notes: [
                "A month is not a fixed number of days, so “1 month” and “30 days” can give different results.",
                "Calculations use calendar dates; times of day and daylight-saving changes don't affect them.",
            ],
        };
    },

    // packages/date-time-engines/src/time.ts (calculateTimeDifference)
    "/tools/time-calculator": () => {
        const diff = calculateTimeDifference(parseClockTime("10:30 PM"), parseClockTime("6:15 AM"));
        const day = calculateTimeDifference(parseClockTime("8:30 AM"), parseClockTime("5:00 PM"));
        return {
            title: "How the time difference is calculated",
            intro: "Both times are converted to seconds after midnight and subtracted. If the end time is earlier than the start time, the calculator assumes it is on the next day.",
            formulas: [
                { label: "Difference", expression: "duration = end − start (in seconds)" },
                { label: "Crossing midnight", expression: "if end < start: duration = end + 24 hours − start" },
            ],
            variables: [],
            example: {
                scenario: "A day shift from 8:30 AM to 5:00 PM, and a night shift from 10:30 PM to 6:15 AM.",
                steps: [
                    `8:30 AM to 5:00 PM = ${day.duration.hours} h ${day.duration.minutes} min.`,
                    "6:15 AM is earlier than 10:30 PM, so it is treated as the next morning: 6:15 + 24:00 − 22:30.",
                    `= ${diff.duration.hours} h ${diff.duration.minutes} min.`,
                ],
                result: `10:30 PM to 6:15 AM = ${diff.duration.hours} h ${diff.duration.minutes} min.`,
            },
            notes: [
                "Durations longer than 24 hours can't be expressed with two clock times; use the date duration calculator for multi-day spans.",
                "Clock times have no time zone or daylight-saving information, so a night when the clocks change can be an hour off.",
            ],
        };
    },

    // apps/web/lib/timecard.ts (shiftMinutes, timecardTotals)
    "/tools/hours-calculator": () => {
        const weekday = { start: "09:00", end: "17:30", breakMinutes: 30 };
        const t = timecardTotals([weekday, weekday, weekday, weekday, weekday, { start: "09:00", end: "13:00", breakMinutes: 0 }], 20, 40, 1.5);
        return {
            title: "How hours and pay are calculated",
            intro: "Each day's hours are the time between start and end, minus unpaid breaks. Weekly hours above the overtime threshold are paid at the overtime multiplier.",
            formulas: [
                { label: "Each shift", expression: "hours = end − start − break (an end earlier than the start is treated as an overnight shift)" },
                { label: "Overtime", expression: "overtime hours = max(0, weekly hours − threshold)" },
                { label: "Pay", expression: "pay = regular hours × rate + overtime hours × rate × multiplier" },
            ],
            variables: [{ symbol: "threshold", meaning: "Weekly hours before overtime (40 by default, the US FLSA standard)" }],
            example: {
                scenario: "Monday to Friday 9:00–17:30 with a 30-minute unpaid break, plus Saturday 9:00–13:00, at $20 an hour with time-and-a-half after 40 hours.",
                steps: [
                    "Each weekday: 8 h 30 min − 30 min = 8 hours, so 40 hours from Monday to Friday.",
                    `Saturday adds 4 hours: ${t.totalMinutes / 60} hours in total, of which ${t.overtimeMinutes / 60} are overtime.`,
                    `Pay = 40 × $20 + ${t.overtimeMinutes / 60} × $20 × 1.5 = ${usd(t.regularPay)} + ${usd(t.overtimePay)}.`,
                ],
                result: `Total: ${t.totalMinutes / 60} hours and ${usd(t.totalPay)} gross pay.`,
            },
            notes: [
                "Overtime is calculated per week. Some states (for example California) also require daily overtime, which isn't modelled.",
                "Pay is gross, before taxes and deductions.",
            ],
        };
    },
};
