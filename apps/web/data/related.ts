// Hand-picked "Related Tools" for each page: the next task a visitor is likely to have.
// These are shown before same-category fill-ins, so established pages pass links to
// newer tools and every tool is reachable from several relevant pages.

const t = (slug: string) => `/tools/${slug}`;

export const RELATED_TOOLS: Record<string, string[]> = {
    // Date & time cluster
    [t("date-calculator")]: [t("days-until-calculator"), t("date-duration-calculator"), t("business-days-calculator"), t("day-of-week-calculator"), t("age-calculator"), t("unix-timestamp-converter")],
    [t("date-duration-calculator")]: [t("days-until-calculator"), t("date-calculator"), t("business-days-calculator"), t("age-calculator"), t("hours-calculator")],
    [t("business-days-calculator")]: [t("days-until-calculator"), t("date-calculator"), t("date-duration-calculator"), t("hours-calculator")],
    [t("days-until-calculator")]: [t("date-calculator"), t("date-duration-calculator"), t("business-days-calculator"), t("age-calculator"), t("pregnancy-due-date-calculator"), t("day-of-week-calculator")],
    [t("age-calculator")]: [t("days-until-calculator"), t("day-of-week-calculator"), t("date-duration-calculator"), t("date-calculator")],
    [t("day-of-week-calculator")]: [t("days-until-calculator"), t("date-calculator"), t("age-calculator")],
    [t("time-calculator")]: [t("military-time-converter"), t("hours-calculator"), t("hourly-to-salary-calculator"), t("date-duration-calculator"), t("unix-timestamp-converter")],
    [t("military-time-converter")]: [t("time-calculator"), t("unix-timestamp-converter"), t("hours-calculator"), t("age-calculator")],
    [t("hours-calculator")]: [t("hourly-to-salary-calculator"), t("salary-calculator"), t("time-calculator"), t("business-days-calculator")],

    // Pay and personal finance
    [t("tip-calculator")]: [t("sales-tax-calculator"), t("percentage-calculator"), t("salary-calculator"), t("hourly-to-salary-calculator")],
    [t("salary-calculator")]: [t("income-tax-calculator"), t("hourly-to-salary-calculator"), t("hours-calculator"), t("home-affordability-calculator"), t("emergency-fund-calculator")],
    [t("capital-gains-tax-calculator")]: [t("income-tax-calculator"), t("stock-profit-calculator"), t("roth-ira-calculator"), t("home-affordability-calculator")],
    [t("income-tax-calculator")]: [t("salary-calculator"), t("capital-gains-tax-calculator"), t("401k-retirement-calculator"), t("hourly-to-salary-calculator"), t("roth-ira-calculator")],
    [t("hourly-to-salary-calculator")]: [t("salary-calculator"), t("hours-calculator"), t("percentage-calculator")],
    [t("mortgage-calculator")]: [t("home-affordability-calculator"), t("amortization-schedule"), t("personal-loan-calculator"), t("emergency-fund-calculator")],
    [t("home-affordability-calculator")]: [t("mortgage-calculator"), t("amortization-schedule"), t("salary-calculator"), t("emergency-fund-calculator")],
    [t("amortization-schedule")]: [t("personal-loan-calculator"), t("mortgage-calculator"), t("home-affordability-calculator"), t("auto-loan-estimator")],
    [t("auto-loan-estimator")]: [t("personal-loan-calculator"), t("amortization-schedule"), t("credit-card-payoff-calculator")],
    [t("personal-loan-calculator")]: [t("debt-payoff-calculator"), t("credit-card-payoff-calculator"), t("amortization-schedule"), t("auto-loan-estimator"), t("mortgage-calculator")],
    [t("credit-card-payoff-calculator")]: [t("debt-payoff-calculator"), t("personal-loan-calculator"), t("emergency-fund-calculator"), t("amortization-schedule")],
    [t("debt-payoff-calculator")]: [t("credit-card-payoff-calculator"), t("personal-loan-calculator"), t("emergency-fund-calculator"), t("amortization-schedule")],
    [t("stock-profit-calculator")]: [t("capital-gains-tax-calculator"), t("percentage-calculator"), t("compound-interest-calculator"), t("inflation-calculator")],
    [t("compound-interest-calculator")]: [t("cd-calculator"), t("percentage-calculator"), t("roth-ira-calculator"), t("401k-retirement-calculator"), t("inflation-calculator")],
    [t("cd-calculator")]: [t("compound-interest-calculator"), t("inflation-calculator"), t("emergency-fund-calculator"), t("roth-ira-calculator")],
    [t("inflation-calculator")]: [t("percentage-calculator"), t("compound-interest-calculator"), t("salary-calculator")],
    [t("student-loan-calculator")]: [t("student-loan-repayment-calculator"), t("personal-loan-calculator"), t("final-grade-calculator")],
    [t("student-loan-repayment-calculator")]: [t("student-loan-calculator"), t("personal-loan-calculator"), t("credit-card-payoff-calculator")],
    [t("401k-retirement-calculator")]: [t("roth-ira-calculator"), t("compound-interest-calculator"), t("finance-calculator"), t("estate-tax-calculator")],
    [t("roth-ira-calculator")]: [t("401k-retirement-calculator"), t("compound-interest-calculator"), t("stock-profit-calculator"), t("finance-calculator")],
    [t("finance-calculator")]: [t("compound-interest-calculator"), t("amortization-schedule"), t("personal-loan-calculator")],
    [t("estate-tax-calculator")]: [t("401k-retirement-calculator"), t("roth-ira-calculator"), t("inflation-calculator")],
    [t("emergency-fund-calculator")]: [t("cd-calculator"), t("debt-payoff-calculator"), t("salary-calculator"), t("credit-card-payoff-calculator"), t("home-affordability-calculator")],

    // Health
    [t("bmi-calculator")]: [t("ideal-weight-calculator"), t("calorie-calculator"), t("body-fat-calculator"), t("pace-calculator")],
    [t("calorie-calculator")]: [t("bmr-calculator"), t("macro-calculator"), t("pace-calculator"), t("bmi-calculator"), t("body-fat-calculator")],
    [t("bmr-calculator")]: [t("calorie-calculator"), t("macro-calculator"), t("body-fat-calculator"), t("bmi-calculator")],
    [t("macro-calculator")]: [t("bmr-calculator"), t("calorie-calculator"), t("body-fat-calculator"), t("bmi-calculator"), t("ideal-weight-calculator")],
    [t("body-fat-calculator")]: [t("bmi-calculator"), t("calorie-calculator"), t("macro-calculator"), t("pace-calculator")],
    [t("ideal-weight-calculator")]: [t("bmi-calculator"), t("calorie-calculator"), t("body-fat-calculator")],
    [t("pace-calculator")]: [t("calorie-calculator"), t("speed-calculator"), t("bmi-calculator")],
    [t("pregnancy-due-date-calculator")]: [t("ovulation-calculator"), t("days-until-calculator"), t("date-calculator")],
    [t("ovulation-calculator")]: [t("pregnancy-due-date-calculator"), t("days-until-calculator"), t("date-calculator")],

    // Education and math
    [t("gpa-calculator")]: [t("grade-calculator"), t("final-grade-calculator"), t("percentage-calculator"), t("word-counter")],
    [t("final-grade-calculator")]: [t("grade-calculator"), t("gpa-calculator"), t("percentage-calculator"), t("word-counter"), t("days-until-calculator")],
    [t("grade-calculator")]: [t("final-grade-calculator"), t("gpa-calculator"), t("percentage-calculator"), t("standard-deviation-calculator")],
    [t("percentage-calculator")]: [t("fraction-calculator"), t("discount-calculator"), t("margin-calculator"), t("tip-calculator"), t("final-grade-calculator"), t("unit-converter"), t("compound-interest-calculator")],
    [t("standard-deviation-calculator")]: [t("percentage-calculator"), t("fraction-calculator"), t("gpa-calculator"), t("final-grade-calculator")],
    [t("fraction-calculator")]: [t("percentage-calculator"), t("standard-deviation-calculator"), t("unit-converter"), t("discount-calculator")],
    [t("discount-calculator")]: [t("percentage-calculator"), t("sales-tax-calculator"), t("margin-calculator"), t("tip-calculator")],
    [t("sales-tax-calculator")]: [t("discount-calculator"), t("margin-calculator"), t("percentage-calculator"), t("tip-calculator")],
    [t("margin-calculator")]: [t("sales-tax-calculator"), t("discount-calculator"), t("percentage-calculator"), t("stock-profit-calculator")],
    [t("word-counter")]: [t("markdown-to-text"), t("final-grade-calculator"), t("gpa-calculator")],

    // Science and conversions
    [t("speed-calculator")]: [t("pace-calculator"), t("unit-converter"), t("velocity-calculator")],
    [t("velocity-calculator")]: [t("speed-calculator"), t("unit-converter")],
    [t("temperature-calculator")]: [t("unit-converter"), t("speed-calculator")],
    [t("unit-converter")]: [t("temperature-calculator"), t("percentage-calculator"), t("pace-calculator"), t("bandwidth-calculator")],

    // Technology
    [t("bandwidth-calculator")]: [t("internet-speed-test"), t("unit-converter"), t("ip-subnet-calculator")],
    [t("internet-speed-test")]: [t("bandwidth-calculator"), t("ip-subnet-calculator")],
    [t("binary-converter")]: [t("base64-encoder-decoder"), t("color-converter"), t("json-formatter")],
    [t("password-generator")]: [t("uuid-generator"), t("base64-encoder-decoder")],
    [t("cron-job-scheduler")]: [t("unix-timestamp-converter"), t("json-formatter")],
    [t("qr-code-generator")]: [t("color-converter"), t("barcode-generator")],
    [t("unix-timestamp-converter")]: [t("cron-job-scheduler"), t("json-formatter"), t("date-calculator")],
    [t("json-formatter")]: [t("base64-encoder-decoder"), t("uuid-generator"), t("markdown-to-html")],
    [t("base64-encoder-decoder")]: [t("json-formatter"), t("binary-converter"), t("uuid-generator")],
    [t("uuid-generator")]: [t("password-generator"), t("json-formatter"), t("unix-timestamp-converter")],
    [t("color-converter")]: [t("qr-code-generator"), t("binary-converter")],
    [t("markdown-to-html")]: [t("markdown-to-text"), t("word-counter"), t("json-formatter")],
    [t("markdown-to-text")]: [t("markdown-to-html"), t("word-counter")],
};
