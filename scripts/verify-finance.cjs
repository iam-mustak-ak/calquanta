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
