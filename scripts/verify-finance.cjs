const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");
require.extensions[".ts"] = (module, filename) => {
  const result = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
  });
  module._compile(result.outputText, filename);
};
const engines = path.join(__dirname, "../packages/financial-engines/src");
const { calculateSalary } = require(path.join(engines, "salary-calculator.ts"));
const { calculateEstateTax } = require(
  path.join(engines, "estate-tax-calculator.ts"),
);
const { US_CPI_DATA, calculateHistoricalInflation } = require(
  path.join(engines, "inflation-calculator.ts"),
);
// Independent examples calculated from IRS 2026 brackets/deductions and SSA wage cap.
assert.equal(
  calculateSalary({ annualSalary: 75000, filingStatus: "single" }).federalTax
    .annual,
  7670,
);
assert.equal(
  calculateSalary({
    annualSalary: 100000,
    filingStatus: "married_filing_jointly",
  }).federalTax.annual,
  7640,
);
assert.equal(
  calculateSalary({ annualSalary: 24150, filingStatus: "head_of_household" })
    .federalTax.annual,
  0,
);
assert.equal(
  calculateSalary({ annualSalary: 200000, filingStatus: "single" }).ficaTax
    .annual,
  14339,
);
const estate = calculateEstateTax({
  realEstate: 16000000,
  investments: 0,
  cashAndSavings: 0,
  vehiclesAndProperty: 0,
  retirementPlans: 0,
  lifeInsurance: 0,
  otherAssets: 0,
  debts: 0,
  funeralAndAdminExpenses: 0,
  charitableDeductions: 0,
  stateEstateTax: 0,
  spousalDeduction: 0,
  lifetimeExemptionUsed: 0,
  year: "2026",
});
assert.equal(estate.federalExemption, 15000000);
assert.equal(estate.federalTax, 400000);
assert.equal(US_CPI_DATA[2023], 304.702);
assert.equal(US_CPI_DATA[2025], 321.943);
assert.equal(
  US_CPI_DATA[2026],
  undefined,
  "An incomplete year's projection must not appear as a historical annual average",
);
assert.ok(
  Math.abs(calculateHistoricalInflation(100, 1970, 2025) - 829.75) < 0.01,
);
console.log("2026 salary/estate and historical CPI regression checks passed.");

// Keep published worked examples aligned with the actual calculator engines.
const { calculateMortgage } = require(
  path.join(engines, "mortgage-calculator.ts"),
);
const { calculateStudentLoan } = require(
  path.join(engines, "student-loan-calculator.ts"),
);
const { calculateTransferTime } = require(
  path.join(__dirname, "../packages/computing-engines/src/bandwidth.ts"),
);
const mortgageExample = calculateMortgage({
  loanAmount: 300000,
  interestRate: 6.5,
  loanTermYears: 30,
  propertyTax: 3600,
  homeInsurance: 1500,
  pmi: 90,
  hoaFees: 75,
  startDate: new Date("2026-11-08T12:00:00Z"),
});
assert.equal(mortgageExample.monthlyPrincipalAndInterest, 1896.2);
assert.equal(mortgageExample.totalMonthlyPayment, 2486.2);
const standardLoan = calculateStudentLoan({
  loanAmount: 30000,
  interestRate: 5.5,
  loanTermYears: 10,
});
const extraLoan = calculateStudentLoan({
  loanAmount: 30000,
  interestRate: 5.5,
  loanTermYears: 10,
  extraPayment: 100,
});
const cents = (value) => Math.round(value * 100) / 100;
assert.equal(cents(standardLoan.monthlyPayment), 325.58);
assert.equal(cents(standardLoan.totalInterest), 9069.46);
assert.equal(cents(extraLoan.totalInterest), 6316.14);
assert.equal(extraLoan.schedule.length, 86);
assert.equal(
  cents(standardLoan.totalInterest - extraLoan.totalInterest),
  2753.32,
);
assert.equal(calculateTransferTime(1000000000, "byte", 100, "mbps"), 80);
assert.ok(
  Math.abs(calculateTransferTime(1, "gb", 100, "mbps") - 85.89934592) < 1e-8,
);
console.log(
  "Published mortgage, extra-payment, and download-time examples verified.",
);

// Income tax calculator: cumulative amounts printed in Rev. Proc. 2026-35 §3.01 Tables 1–4.
const { calculateIncomeTax, taxFromBrackets, INCOME_TAX_TABLES } = require(
  path.join(engines, "income-tax-calculator.ts"),
);
for (const [status, points] of Object.entries({
  single: [[52025, 5987], [109125, 18549], [661375, 199237.75]],
  married_filing_jointly: [[104050, 11974], [793650, 213290.5]],
  head_of_household: [[69650, 7993], [661350, 197360]],
  married_filing_separately: [[396825, 106645.25]],
})) {
  for (const [income, tax] of points) {
    assert.equal(
      taxFromBrackets(income, INCOME_TAX_TABLES[2027].brackets[status]).tax,
      tax,
    );
  }
}
// 2026 single matches the salary calculator; 2027 MFJ with two children.
assert.equal(
  calculateIncomeTax({ taxYear: 2026, filingStatus: "single", grossIncome: 75000 })
    .totalTax,
  7670,
);
const mfj2027 = calculateIncomeTax({
  taxYear: 2027,
  filingStatus: "married_filing_jointly",
  grossIncome: 120000,
  qualifyingChildren: 2,
  taxWithheld: 6000,
});
assert.equal(mfj2027.taxableIncome, 86800);
assert.equal(mfj2027.taxBeforeCredits, 9904);
assert.equal(mfj2027.totalTax, 5304);
assert.equal(mfj2027.refundOrOwed, 696);
assert.equal(
  calculateIncomeTax({
    taxYear: 2027,
    filingStatus: "married_filing_jointly",
    grossIncome: 160000,
    filersAge65: 2,
  }).seniorDeduction,
  10800,
);
console.log("2026/2027 income tax bracket checks passed.");

// Capital gains: 0/15/20% thresholds from Rev. Proc. 2025-32 / 2026-35 §3.03, stacked on ordinary income.
const { calculateCapitalGainsTax: cg } = require(
  path.join(engines, "capital-gains-tax-calculator.ts"),
);
const base = { taxYear: 2027, filingStatus: "single", costBasis: 30000, salePrice: 50000, longTerm: true, otherIncome: 80000 };
const ltSingle = cg(base);
assert.equal(ltSingle.federalTax, 3000);
assert.equal(ltSingle.taxedAt15, 20000);
assert.equal(ltSingle.marginalRate, 15);
assert.equal(cg({ ...base, longTerm: false }).federalTax, 4400);
// MFJ with $60k of wages: the whole $50k gain fits under the $102,100 zero-rate amount.
const zero = cg({ ...base, filingStatus: "married_filing_jointly", otherIncome: 60000, costBasis: 0, salePrice: 50000 });
assert.equal(zero.federalTax, 0);
assert.equal(zero.taxedAt0, 50000);
// NIIT: 3.8% of the smaller of the gain and MAGI over $200,000.
const niit = cg({ ...base, otherIncome: 250000, costBasis: 0, salePrice: 100000 });
assert.equal(niit.federalTax, 15000);
assert.equal(niit.niit, 3800);
// Home sale: $500,000 joint exclusion.
assert.equal(
  cg({ ...base, filingStatus: "married_filing_jointly", costBasis: 200000, salePrice: 800000, primaryHome: true }).taxableGain,
  100000,
);
// Loss: $3,000 offsets 22%-bracket income, $7,000 carries forward.
const loss = cg({ ...base, costBasis: 60000, salePrice: 50000 });
assert.equal(loss.lossDeducted, 3000);
assert.equal(loss.lossCarryover, 7000);
assert.equal(loss.federalTax, -660);
console.log("2026/2027 capital gains tax checks passed.");
assert.equal(cg({ ...base, costBasis: 60000, salePrice: 50000, primaryHome: true }).lossDeducted, 0);
