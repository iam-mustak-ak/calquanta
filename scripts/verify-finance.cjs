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
