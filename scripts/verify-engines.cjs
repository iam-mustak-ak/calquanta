// Calculation baseline for the redesign.
//
// 1. Known-answer checks: expected values derived independently (standard formulas,
//    hand calculation) — these prove the engines are mathematically right.
// 2. Golden snapshot: the current output of every engine/lib function for fixed inputs,
//    stored in scripts/fixtures/engine-baseline.json — this proves the redesign does not
//    change any result. Regenerate ONLY after an intentional, separately tested formula fix:
//      node scripts/verify-engines.cjs --update
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");

const root = path.resolve(__dirname, "..");
const ts = require("typescript");
const fixture = path.join(__dirname, "fixtures/engine-baseline.json");
const update = process.argv.includes("--update");

// Some engines date their schedules from "today" (new Date()). Freeze the clock so the
// snapshots only change when a calculation changes, not when the calendar day does.
const RealDate = Date;
const FROZEN_NOW = RealDate.UTC(2026, 0, 1, 12, 0, 0);
class FrozenDate extends RealDate {
  constructor(...args) {
    if (args.length === 0) super(FROZEN_NOW);
    else super(...args);
  }
  static now() {
    return FROZEN_NOW;
  }
}
global.Date = FrozenDate;

// Engines import decimal.js/date-fns/marked; resolve them from the web app if not found locally.
const fallbackPaths = [path.join(root, "apps/web/node_modules"), path.join(root, "packages/financial-engines/node_modules")];
const originalResolve = Module._resolveFilename;
Module._resolveFilename = function (request, parent, ...rest) {
  try {
    return originalResolve.call(this, request, parent, ...rest);
  } catch (error) {
    if (request.startsWith(".") || path.isAbsolute(request)) throw error;
    return originalResolve.call(this, request, { ...parent, paths: fallbackPaths }, ...rest);
  }
};
require.extensions[".ts"] = (module, filename) => {
  const { outputText } = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
  });
  module._compile(outputText, filename);
};

const pkg = (name) => require(path.join(root, "packages", name, "src/index.ts"));
const lib = (name) => require(path.join(root, "apps/web/lib", `${name}.ts`));
const F = pkg("financial-engines");
const H = pkg("health-fitness-engines");
const C = pkg("computing-engines");
const D = pkg("date-time-engines");
const P = pkg("physics-engines");
const L = {
  affordability: lib("affordability"),
  color: lib("color"),
  dates: lib("date-utils"),
  grades: lib("grades"),
  holidays: lib("holidays"),
  loan: lib("loan"),
  markdown: lib("markdown"),
  math: lib("math-tools"),
  pregnancy: lib("pregnancy"),
  pricing: lib("pricing"),
  timecard: lib("timecard"),
  units: lib("units"),
  words: lib("word-count"),
};

const day = (y, m, d) => new Date(y, m - 1, d); // local midnight, as the UI builds dates
const START = day(2026, 1, 1);

// ---------------------------------------------------------------- 1. known answers
const known = [];
const near = (name, actual, expected, tolerance = 0.005) =>
  known.push(() => assert.ok(Math.abs(actual() - expected) <= tolerance, `${name}: got ${actual()}, expected ${expected} ±${tolerance}`));
const same = (name, actual, expected) => known.push(() => assert.deepEqual(actual(), expected, name));

// Amortizing payment M = P·r(1+r)^n / ((1+r)^n − 1)
near("mortgage P&I 300k @6.5% 30y", () => F.calculateMortgage({ loanAmount: 300000, interestRate: 6.5, loanTermYears: 30, startDate: START }).monthlyPrincipalAndInterest, 1896.2);
near("amortization 20k @7% 5y", () => F.calculateSimpleLoan({ loanAmount: 20000, interestRate: 7, loanTermYears: 5, startDate: START }).monthlyPayment, 396.02);
near("auto loan 25k financed @7% 60m", () => F.calculateAutoLoan({ vehiclePrice: 30000, downPayment: 5000, tradeInValue: 0, interestRate: 7, loanTermMonths: 60, salesTaxRate: 0, fees: 0 }).monthlyPayment, 495.03);
near("student loan 10k @5% 10y", () => F.calculateStudentLoan({ loanAmount: 10000, interestRate: 5, loanTermYears: 10 }).monthlyPayment, 106.07);
near("lib/loan payment 20k @7% 60m", () => L.loan.monthlyPayment(20000, 7, 60), 396.02);
// FV = P(1 + r/12)^(12t)
near("compound 10k @5% 10y monthly", () => F.calculateCompoundInterest({ initialDeposit: 10000, monthlyContribution: 0, interestRate: 5, years: 10, compoundingFrequency: "monthly" }).totalAmount, 16470.09);
near("inflation 1000 @3% 10y", () => F.calculateInflation({ amount: 1000, averageRate: 3, years: 10 }).futureValue, 1343.92);
near("TVM FV pv=-1000 i=5 n=10", () => F.calculateFV(10, 5, -1000, 0), 1628.89);
near("TVM PMT pv=10000 i=6 n=5", () => F.calculatePMT(5, 6, 10000, 0), -2373.96);
// n = −ln(1 − rB/M) / ln(1 + r), rounded up
same("credit card 5000 @18% $200/mo months", () => F.calculateCreditCardPayoff({ balance: 5000, interestRate: 18, monthlyPayment: 200 }).monthsToPayoff, 32);
near("stock profit 10 sh 100→120, $10 fees", () => F.calculateStockProfit({ buyPrice: 100, sellPrice: 120, shares: 10, buyCommission: 5, sellCommission: 5 }).netProfit, 190);
same("emergency fund 3000/mo × 6", () => F.calculateEmergencyFund({ rentOrMortgage: 1500, utilities: 200, food: 600, transportation: 300, insurance: 200, debtPayments: 100, otherExpenses: 100, targetMonths: 6, currentSavings: 0 }).targetFundAmount, 18000);
// BMI = kg/m² ; imperial ×703
near("BMI 70kg 175cm", () => H.calculateBMI({ weight: 70, height: 175, unit: "metric" }).bmi, 22.9, 0.001);
near("BMI 154lb 69in", () => H.calculateBMI({ weight: 154, height: 69, unit: "imperial" }).bmi, 22.7, 0.001);
// Mifflin-St Jeor: 10w + 6.25h − 5a + 5
near("BMR male 80kg 180cm 30y", () => H.calculateCalories({ weight: 80, height: 180, age: 30, gender: "male", activityLevel: "sedentary", unit: "metric" }).bmr, 1780, 0.5);
// US Navy (metric): 495 / (1.0324 − 0.19077·log10(waist−neck) + 0.15456·log10(height)) − 450 = 16.44
near("body fat Navy male", () => H.calculateBodyFat({ gender: "male", height: 178, weight: 80, neck: 38, waist: 85, unit: "metric" }).bodyFatPercentage, 16.4, 0.05);
same("subnet 192.168.1.10/24", () => { const s = C.calculateSubnet("192.168.1.10", 24); return [s.networkAddress, s.broadcastAddress, s.usableHosts]; }, ["192.168.1.0", "192.168.1.255", "254"]);
same("decimal 10 → binary", () => C.decimalToBinary("10"), "1010");
same("text A → binary", () => C.textToBinary("A"), "01000001");
same("binary → hex", () => C.binaryToHex("11111111"), "FF");
same("age 1990-06-15 at 2026-11-24", () => { const a = D.calculateAge(day(1990, 6, 15), day(2026, 11, 24)); return [a.years, a.months, a.days]; }, [36, 5, 9]);
same("day of week 2026-11-24", () => D.calculateDayOfWeek("2026-11-24").dayOfWeek, "Tuesday");
same("business days Thanksgiving week", () => D.countBusinessDays("2026-11-23", "2026-11-27", { excludeUsHolidays: true }).businessDays, 4);
same("duration Jan 1 → Mar 1 2026", () => D.calculateDateDuration(day(2026, 1, 1), day(2026, 3, 1)).totalDays, 59);
near("100 °C → °F", () => P.convertTemperature(100, "celsius").fahrenheit, 212);
near("0 °F → K", () => P.convertTemperature(0, "fahrenheit").kelvin, 255.37);
near("150 km in 2 h → km/h", () => P.calculateSpeed(150, "km", 2, "hours")["km/h"], 75, 1e-9);
// v = v0 + at → 0 + 2·5 = 10 ; d = v0·t + ½at² = 25
same("kinematics v0=0 a=2 t=5", () => { const k = P.solveKinematics({ initialVelocity: 0, acceleration: 2, time: 5 }); return [k.finalVelocity, k.displacement]; }, [10, 25]);
same("LMP due date (+280 d)", () => L.pregnancy.estimateDueDate("lmp", "2026-01-01", 28), "2026-10-08");
same("shift 09:00–17:00, 30 min break", () => L.timecard.shiftMinutes({ start: "09:00", end: "17:00", breakMinutes: 30 }), 450);
near("1 mile → km", () => { const len = L.units.UNIT_CATEGORIES.find((c) => c.id === "length"); const u = (id) => len.units.find((x) => x.id === id); return L.units.convert(1, u("mi"), u("km")); }, 1.609344, 1e-9);
near("contrast white/black", () => L.color.contrastRatio({ r: 255, g: 255, b: 255 }, { r: 0, g: 0, b: 0 }), 21, 1e-9);
same("words in a sentence", () => L.words.analyzeText("The quick brown fox jumps.").words, 5);

// ---------------------------------------------------------------- 2. golden snapshot
const cases = {
  // financial
  mortgage: () => F.calculateMortgage({ loanAmount: 320000, interestRate: 6.75, loanTermYears: 30, propertyTax: 4800, homeInsurance: 1500, pmi: 120, hoaFees: 50, otherCosts: 25, startDate: START, propertyTaxIncreaseRate: 2, homeInsuranceIncreaseRate: 3, hoaFeeIncreaseRate: 1, otherCostsIncreaseRate: 1 }),
  amortization: () => F.calculateSimpleLoan({ loanAmount: 150000, interestRate: 5.25, loanTermYears: 15, startDate: START }),
  autoLoan: () => F.calculateAutoLoan({ vehiclePrice: 35000, downPayment: 4000, tradeInValue: 6000, interestRate: 6.9, loanTermMonths: 72, salesTaxRate: 7.25, fees: 650 }),
  compoundInterest: () => F.calculateCompoundInterest({ initialDeposit: 5000, monthlyContribution: 250, interestRate: 7, years: 20, compoundingFrequency: "monthly" }),
  creditCardFixed: () => F.calculateCreditCardPayoff({ balance: 8000, interestRate: 22.9, monthlyPayment: 300 }),
  creditCardGoal: () => F.calculateCreditCardPayoff({ balance: 8000, interestRate: 22.9, payoffMonths: 24 }),
  emergencyFund: () => F.calculateEmergencyFund({ rentOrMortgage: 1800, utilities: 250, food: 700, transportation: 400, insurance: 300, debtPayments: 250, otherExpenses: 200, targetMonths: 6, currentSavings: 9000 }),
  estateTax2026: () => F.calculateEstateTax({ realEstate: 6000000, investments: 9000000, cashAndSavings: 1000000, vehiclesAndProperty: 200000, retirementPlans: 2000000, lifeInsurance: 1500000, otherAssets: 300000, debts: 800000, funeralAndAdminExpenses: 150000, charitableDeductions: 500000, stateEstateTax: 0, spousalDeduction: 0, lifetimeExemptionUsed: 1000000, year: "2026" }),
  tvm: () => ({ fv: F.calculateFV(120, 0.5, -10000, -200), fvBegin: F.calculateFV(120, 0.5, -10000, -200, "BEGIN"), pv: F.calculatePV(10, 6, -1000, 0), pmt: F.calculatePMT(360, 0.5, 250000, 0), n: F.calculateN(5, -500, 10000, 0), iy: F.calculateIY(10, -1000, 0, 2000) }),
  inflation: () => F.calculateInflation({ amount: 2500, averageRate: 3.2, years: 15 }),
  inflationHistorical: () => F.calculateHistoricalInflation(100, 2000, 2024),
  retirement401k: () => F.calculate401k({ currentAge: 30, retirementAge: 65, lifeExpectancy: 90, currentBalance: 25000, annualSalary: 75000, contributionPercent: 8, employerMatchPercent: 50, employerMatchLimit: 6, annualReturnRate: 7, salaryIncreaseRate: 3, inflationRate: 2.5 }),
  rothIra: () => F.calculateRothIra({ currentAge: 28, retirementAge: 65, startingBalance: 5000, annualContribution: 7000, expectedReturn: 7, marginalTaxRate: 22 }),
  salarySingle: () => F.calculateSalary({ annualSalary: 85000, filingStatus: "single" }),
  salaryMarried: () => F.calculateSalary({ annualSalary: 160000, filingStatus: "married_filing_jointly" }), salaryHoh: () => F.calculateSalary({ annualSalary: 62000, filingStatus: "head_of_household" }),
  stockLoss: () => F.calculateStockProfit({ buyPrice: 52.4, sellPrice: 47.1, shares: 120, buyCommission: 4.95, sellCommission: 4.95 }),
  studentLoanExtra: () => F.calculateStudentLoan({ loanAmount: 32000, interestRate: 5.5, loanTermYears: 10, extraPayment: 100 }),
  studentLoanPayoff: () => F.calculateLoanPayoff({ balance: 28000, rate: 6.2, monthlyPayment: 400 }),
  // health
  bmi: () => [H.calculateBMI({ weight: 95, height: 180, unit: "metric" }), H.calculateBMI({ weight: 110, height: 64, unit: "imperial" })],
  calories: () => ["sedentary", "light", "moderate", "active", "very_active"].map((activityLevel) => H.calculateCalories({ weight: 65, height: 165, age: 41, gender: "female", activityLevel, unit: "metric" })),
  bodyFat: () => [H.calculateBodyFat({ gender: "female", height: 65, weight: 150, neck: 13, waist: 30, hip: 40, unit: "imperial" }), H.calculateBodyFat({ gender: "male", height: 182, weight: 88, neck: 40, waist: 92, unit: "metric" })],
  idealWeight: () => [H.calculateIdealWeight({ gender: "male", height: 70, unit: "imperial", frameSize: "medium" }), H.calculateIdealWeight({ gender: "female", height: 160, unit: "metric", frameSize: "small" })],
  // computing
  bandwidth: () => ({ convert: C.convertBandwidth(100, "mbps"), transfer: C.calculateTransferTime(4.5, "gb", 250, "mbps"), format: C.formatTime(3725) }),
  binary: () => ({ textToBinary: C.textToBinary("Hi!"), binaryToText: C.binaryToText("01001000 01101001"), base: C.convertBase("255", 10, 16), hexToBinary: C.hexToBinary("1F") }),
  subnetV4: () => C.calculateSubnet("10.20.30.40", 21),
  subnetV6: () => C.calculateSubnet("2001:db8::1", 64),
  // date & time
  age: () => D.calculateAge(day(1985, 2, 28), day(2026, 11, 24)),
  zodiac: () => D.getZodiacSign(day(1990, 8, 23)),
  businessDays: () => ({ count: D.countBusinessDays("2026-12-01", "2027-01-15", { excludeUsHolidays: true }), add: D.addBusinessDays("2026-12-22", 10, true) }),
  shiftDate: () => [D.shiftDate(day(2026, 1, 31), { years: 0, months: 1, weeks: 0, days: 0 }, "add"), D.shiftDate(day(2026, 3, 15), { years: 1, months: 2, weeks: 3, days: 4 }, "subtract")],
  dayOfWeek: () => D.calculateDayOfWeek("2000-02-29"),
  duration: () => [D.calculateDateDuration(day(2024, 2, 29), day(2026, 11, 24)), D.calculateDateDuration(day(2026, 1, 1), day(2026, 12, 31), true)],
  clock: () => { const a = D.parseClockTime("10:45 PM"); const b = D.parseClockTime("06:15"); return { a, b, diff: D.calculateTimeDifference(a, b), shifted: D.shiftTime(a, { isNegative: false, hours: 3, minutes: 30, seconds: 0, totalSeconds: 12600 }, "add") }; },
  // physics
  speed: () => ({ speed: P.calculateSpeed(26.2, "miles", 3.5, "hours"), distance: P.calculateDistance(60, "mph", 90, "minutes"), time: P.calculateTime(5, "km", 12, "km/h") }),
  temperature: () => [P.convertTemperature(-40, "celsius"), P.convertTemperature(300, "kelvin"), P.convertTemperature(500, "rankine")],
  kinematics: () => [P.solveKinematics({ initialVelocity: 5, finalVelocity: 25, time: 4 }), P.solveKinematics({ initialVelocity: 0, acceleration: 9.81, displacement: 20 })],
  // app-local lib
  affordability: () => L.affordability.maxHomePrice({ annualIncome: 110000, monthlyDebts: 600, downPayment: 40000, ratePct: 6.5, years: 30, propertyTaxPct: 1.1, insuranceAnnual: 1800, hoaMonthly: 0, pmiPct: 0.5, frontEndPct: 28, backEndPct: 36 }),
  personalLoan: () => ({ payment: L.loan.monthlyPayment(15000, 11.5, 48), apr: L.loan.aprWithFee(15000, 11.5, 48, 5), schedule: L.loan.yearlySchedule(15000, 11.5, 48) }),
  color: () => { const c = L.color.parseColor("#3159A5"); return { c, hex: L.color.rgbToHex(c), hsl: L.color.rgbToHsl(c), hsv: L.color.rgbToHsv(c), cmyk: L.color.rgbToCmyk(c), contrast: L.color.contrastRatio(c, { r: 255, g: 255, b: 255 }), parsed: ["rgb(10, 20, 30)", "hsl(200, 50%, 40%)", "#abc", "nope"].map(L.color.parseColor) }; },
  dates: () => ({ add: L.dates.addDaysIso("2026-02-27", 3), between: L.dates.daysBetween("2026-01-01", "2026-12-25"), weekday: L.dates.weekdayOf("2026-11-24") }),
  holidays: () => ({ easter2027: L.holidays.easterSunday(2027), upcoming: L.holidays.upcomingEvents("2026-11-24") }),
  pregnancy: () => ({ methods: ["lmp", "conception", "ivf3", "ivf5"].map((m) => L.pregnancy.estimateDueDate(m, "2026-03-10", 31)), progress: L.pregnancy.pregnancyProgress("2026-10-08", "2026-06-01"), ovulation: L.pregnancy.ovulationCycles("2026-11-01", 30, 3, 13) }),
  timecard: () => L.timecard.timecardTotals([{ start: "08:00", end: "17:30", breakMinutes: 30 }, { start: "22:00", end: "06:00", breakMinutes: 0 }, { start: "09:00", end: "18:00", breakMinutes: 60 }, { start: "07:00", end: "19:00", breakMinutes: 45 }, { start: "08:30", end: "17:00", breakMinutes: 30 }], 24.5, 40, 1.5),
  units: () => L.units.UNIT_CATEGORIES.map((cat) => ({ cat: cat.id, values: cat.units.map((u) => [u.id, L.units.convert(3.5, u, cat.units[0])]) })),
  markdown: () => ({ html: L.markdown.markdownToHtml("# Title\n\nSome **bold** text\nnext line\n\n- a\n- [link](https://example.com)", { breaks: true, fullDocument: false }), text: L.markdown.markdownToText("# Title\n\n1. one\n2. [two](https://x.y)\n\n> quote", { keepListMarkers: true, includeLinkUrls: true }) }),
  wordCount: () => L.words.analyzeText("Calculators help people decide. Calculators should explain their formulas! Do they? Yes — clearly.\n\nNew paragraph here."),
};

// Dates serialize as local calendar values so the snapshot does not depend on the time zone.
const pad = (n) => String(n).padStart(2, "0");
const normalize = (value) =>
  JSON.parse(
    JSON.stringify(value, function (key, v) {
      const raw = this[key];
      if (raw instanceof Date) return `${raw.getFullYear()}-${pad(raw.getMonth() + 1)}-${pad(raw.getDate())}`;
      if (typeof v === "number" && !Number.isFinite(v)) return String(v);
      return v;
    }),
  );

const snapshot = {};
for (const [name, run] of Object.entries(cases)) {
  try {
    snapshot[name] = normalize(run());
  } catch (error) {
    snapshot[name] = { threw: String(error.message) };
  }
}

// ---------------------------------------------------------------- run
// Macros: grams = calories × share ÷ (4 kcal protein/carbs, 9 kcal fat)
same("macros 2000 kcal balanced 30/40/30", () => { const m = H.macrosFromCalories(2000, H.MACRO_PRESETS.balanced); return [m.protein, m.carbs, m.fat]; }, [150, 200, 67]);
same("macros keto 1800 kcal 25/5/70", () => { const m = H.macrosFromCalories(1800, H.MACRO_PRESETS.keto); return [m.protein, m.carbs, m.fat]; }, [113, 23, 140]);
// Female 65 kg, 165 cm, 41 y, moderate: BMR 1,315.25 × 1.55 → TDEE 2,039 kcal
same("macros maintain from TDEE", () => { const m = H.calculateMacros({ weight: 65, height: 165, age: 41, gender: "female", activityLevel: "moderate", unit: "metric", goal: "maintain", split: H.MACRO_PRESETS.balanced }); return [m.calories, m.protein, m.carbs, m.fat, m.proteinPerKg]; }, [2039, 153, 204, 68, 2.4]);
same("macros calorie override", () => H.calculateMacros({ weight: 180, height: 70, age: 30, gender: "male", activityLevel: "active", unit: "imperial", goal: "lose", split: H.MACRO_PRESETS.high_protein, calorieOverride: 2200 }).protein, 220);

// BMR: Mifflin-St Jeor, revised Harris-Benedict (Roza & Shizgal 1984), Katch-McArdle
same("bmr male 80 kg 180 cm 30 y, 15% fat", () => { const r = H.calculateBmr({ weight: 80, height: 180, age: 30, gender: "male", unit: "metric", bodyFatPercent: 15 }); return [r.mifflinStJeor, r.harrisBenedict, r.katchMcArdle, r.tdee.moderate]; }, [1780, 1854, 1839, 2759]);
same("bmr female 65 kg 165 cm 41 y", () => { const r = H.calculateBmr({ weight: 65, height: 165, age: 41, gender: "female", unit: "metric" }); return [r.mifflinStJeor, r.harrisBenedict, r.katchMcArdle]; }, [1315, 1382, null]);

// Debt snowball / avalanche: 0% case worked by hand; with interest, avalanche never costs more.
same("debt snowball 0% two debts", () => { const p = F.calculateDebtPayoff([{ name: "A", balance: 1000, apr: 0, minPayment: 50 }, { name: "B", balance: 500, apr: 0, minPayment: 25 }], 150, "snowball"); return [p.months, p.totalInterest, p.order.map((o) => `${o.name}@${o.paidOffMonth}`)]; }, [10, 0, ["B@5", "A@10"]]);
same("debt avalanche targets highest APR first", () => { const debts = [{ name: "Card", balance: 3000, apr: 24, minPayment: 90 }, { name: "Loan", balance: 1000, apr: 6, minPayment: 40 }]; const a = F.calculateDebtPayoff(debts, 400, "avalanche"); const s = F.calculateDebtPayoff(debts, 400, "snowball"); return [a.order[0].name, s.order[0].name, a.totalInterest < s.totalInterest, a.paidOff && s.paidOff]; }, ["Card", "Loan", true, true]);
// One debt, $1,000 at 12% with $100/month: 11 payments and $59.06 of interest by hand.
same("debt single 1000 @12% $100", () => { const p = F.calculateDebtPayoff([{ name: "X", balance: 1000, apr: 12, minPayment: 25 }], 100, "avalanche"); return [p.months, Math.round(p.totalInterest)]; }, [11, 59]);

// Pricing: sales tax add/remove, margin vs markup, stacked discounts.
same("sales tax add 8.25% on $100", () => L.pricing.salesTax(100, 8.25, "add"), { beforeTax: 100, tax: 8.25, afterTax: 108.25 });
same("sales tax remove 8.25% from $108.25", () => L.pricing.salesTax(108.25, 8.25, "remove"), { beforeTax: 100, tax: 8.25, afterTax: 108.25 });
same("margin from price: cost 60, price 100", () => { const m = L.pricing.margin(60, { price: 100 }); return [m.profit, m.marginPct, m.markupPct]; }, [40, 40, 66.67]);
same("price from 40% margin on cost 60", () => L.pricing.margin(60, { marginPct: 40 }).price, 100);
same("price from 50% markup on cost 60", () => L.pricing.margin(60, { markupPct: 50 }).price, 90);
same("discount 20% then extra 10% off $100", () => { const d = L.pricing.discount(100, 20, 10); return [d.finalPrice, d.saved, d.totalPercentOff]; }, [72, 28, 28]);
same("sales tax table: 51 jurisdictions, CA 7.25", () => [L.pricing.STATE_SALES_TAX.length, L.pricing.STATE_SALES_TAX.find((s) => s.name === "California").state], [51, 7.25]);

// CD: balance = P(1 + APY)^(months/12); APY = (1 + APR/n)^n − 1
same("cd $10,000 at 4.5% APY, 12 months", () => { const r = F.calculateCd({ deposit: 10000, rate: 4.5, termMonths: 12 }); return [r.finalBalance, r.interest]; }, [10450, 450]);
same("cd $10,000 at 4% APY, 5 years", () => F.calculateCd({ deposit: 10000, rate: 4, termMonths: 60 }).finalBalance, 12166.53);
same("cd 6 months at 5% APY", () => F.calculateCd({ deposit: 5000, rate: 5, termMonths: 6 }).interest, 123.48);
near("APR 4.4% daily → APY", () => F.aprToApy(4.4, "daily"), 4.498, 0.0005);
same("cd after 24% tax", () => F.calculateCd({ deposit: 10000, rate: 4.5, termMonths: 12, taxRate: 24 }).afterTaxInterest, 342);

// Fractions: parse mixed numbers, add with the LCD, divide by the reciprocal, simplify.
same("parse 1 1/2, -3/4, 0.75", () => ["1 1/2", "-3/4", "0.75", "6/8", "2/0"].map(L.math.parseFraction), [{ n: 3, d: 2 }, { n: -3, d: 4 }, { n: 3, d: 4 }, { n: 3, d: 4 }, null]);
same("1/2 + 1/3 = 5/6", () => L.math.fractionOp({ n: 1, d: 2 }, "+", { n: 1, d: 3 }).result, { n: 5, d: 6 });
same("3/4 - 5/6 = -1/12", () => L.math.fractionOp({ n: 3, d: 4 }, "-", { n: 5, d: 6 }).result, { n: -1, d: 12 });
same("2/3 × 9/4 = 3/2 (mixed 1 1/2)", () => { const r = L.math.fractionOp({ n: 2, d: 3 }, "×", { n: 9, d: 4 }).result; return [r, L.math.toMixed(r)]; }, [{ n: 3, d: 2 }, "1 1/2"]);
same("3/4 ÷ -1/2 = -3/2", () => L.math.fractionOp({ n: 3, d: 4 }, "÷", { n: -1, d: 2 }).result, { n: -3, d: 2 });
same("toMixed -7/4", () => L.math.toMixed({ n: -7, d: 4 }), "-1 3/4");
// Statistics: classic data set 2,4,4,4,5,5,7,9 has mean 5, population SD 2, sample SD √(32/7).
same("describe 2,4,4,4,5,5,7,9", () => { const s = L.math.describe(L.math.parseNumbers("2, 4 4\n4;5,5,7,9")); return [s.count, s.mean, s.median, s.modes, s.range, s.populationSd, Number(s.sampleSd.toFixed(6))]; }, [8, 5, 4.5, [4], 7, 2, 2.13809]);
same("parseNumbers rejects text", () => L.math.parseNumbers("1, 2, x"), null);

// Grades: weighted average Σ(g×w)/Σw, points average, letter scale; military time conversions.
same("weighted 90×20 + 80×30 + 70×50", () => L.grades.weightedAverage([{ grade: 90, weight: 20 }, { grade: 80, weight: 30 }, { grade: 70, weight: 50 }]).average, 77);
same("weighted with 50% graded", () => L.grades.weightedAverage([{ grade: 92, weight: 20 }, { grade: 84, weight: 30 }]).average, 87.2);
near("points 45/50 + 80/100", () => L.grades.pointsAverage([{ earned: 45, possible: 50 }, { earned: 80, possible: 100 }]).average, 83.3333, 0.0001);
same("letters 93, 89.9, 59", () => [93, 89.9, 59].map((p) => L.grades.letterGrade(p).letter), ["A", "B+", "F"]);
same("24h → 12h", () => ["0000", "0730", "1200", "1730", "2359", "2400"].map((s) => L.grades.format12(L.grades.parse24(s))), ["12:00 AM", "7:30 AM", "12:00 PM", "5:30 PM", "11:59 PM", "12:00 AM"]);
same("12h → 24h", () => ["12:15 am", "5 PM", "11:59 p.m.", "12:00 PM"].map((s) => L.grades.format24(L.grades.parse12(s))), ["0015", "1700", "2359", "1200"]);
same("spoken", () => ["0730", "1700", "0000", "2145", "0905"].map((s) => L.grades.spoken24(L.grades.parse24(s))), ["zero seven thirty hours", "seventeen hundred hours", "zero hundred hours", "twenty-one forty-five hours", "zero nine zero five hours"]);
same("invalid times", () => [L.grades.parse24("2460"), L.grades.parse12("13:00 pm"), L.grades.parse24("abc")], [null, null, null]);

const failures = [];
for (const check of known) {
  try {
    check();
  } catch (error) {
    failures.push(`known-answer ${error.message}`);
  }
}

if (update) {
  fs.mkdirSync(path.dirname(fixture), { recursive: true });
  fs.writeFileSync(fixture, JSON.stringify(snapshot, null, 1) + "\n");
  console.log(`Wrote ${Object.keys(snapshot).length} engine baselines to ${path.relative(root, fixture)}.`);
} else {
  const expected = JSON.parse(fs.readFileSync(fixture, "utf8"));
  for (const name of new Set([...Object.keys(expected), ...Object.keys(snapshot)])) {
    try {
      assert.deepEqual(snapshot[name], expected[name]);
    } catch {
      failures.push(`snapshot "${name}" differs from scripts/fixtures/engine-baseline.json`);
    }
  }
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log(`Engine checks passed: ${known.length} known answers, ${Object.keys(snapshot).length} baseline snapshots.`);
