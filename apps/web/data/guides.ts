import { blogPosts } from "./posts";

// Explicit relationships keep contextual links relevant and use existing URLs.
export const toolGuideSlugs: Record<string, string[]> = {
  "salary-calculator": ["ultimate-salary-paycheck-math-guide"],
  "mortgage-calculator": [
    "ultimate-mortgage-calculator-guide",
    "mortgage-payment-vs-principal-interest-example",
  ],
  "auto-loan-estimator": ["ultimate-auto-loan-estimator-guide"],
  "amortization-schedule": ["understanding-amortization-schedules-guide"],
  "compound-interest-calculator": ["ultimate-compound-interest-guide"],
  "401k-retirement-calculator": [
    "401k-retirement-calculator-guide",
    "2026-401k-contribution-limits",
    "5-steps-to-retire-millionaire-with-401k-calculator",
  ],
  "roth-ira-calculator": ["ultimate-roth-ira-calculator-guide"],
  "stock-profit-calculator": ["ultimate-stock-profit-calculator-guide"],
  "emergency-fund-calculator": ["ultimate-emergency-fund-calculator-guide"],
  "estate-tax-calculator": ["ultimate-estate-tax-calculator-guide"],
  "finance-calculator": ["ultimate-finance-tvm-calculator-guide"],
  "student-loan-calculator": [
    "ultimate-student-loan-repayment-guide",
    "extra-100-student-loan-payment-example",
  ],
  "student-loan-repayment-calculator": [
    "ultimate-student-loan-repayment-guide",
    "extra-100-student-loan-payment-example",
  ],
  "credit-card-payoff-calculator": ["ultimate-credit-card-payoff-guide"],
  "inflation-calculator": ["ultimate-inflation-purchasing-power-guide"],
  "tip-calculator": ["ultimate-tip-calculator-guide"],
  "bmi-calculator": ["understanding-bmi-health-metrics-guide"],
  "calorie-calculator": ["ultimate-calorie-tdee-nutrition-guide"],
  "body-fat-calculator": ["ultimate-body-fat-percentage-guide"],
  "ideal-weight-calculator": [
    "ultimate-guide-ideal-body-weight-formulas",
    "ideal-body-weight-vs-healthy-bmi-comparison",
    "why-body-frame-size-matters-ideal-weight-wrist",
  ],
  "gpa-calculator": ["ultimate-gpa-calculator-guide"],
  "date-duration-calculator": ["ultimate-date-duration-calculator-guide"],
  "age-calculator": ["ultimate-age-calculator-guide"],
  "date-calculator": ["ultimate-date-calculator-guide"],
  "day-of-week-calculator": ["ultimate-date-calculator-guide"],
  "bandwidth-calculator": [
    "understanding-bandwidth-internet-speed-guide",
    "mbps-vs-mb-per-second-download-time",
  ],
  "cron-job-scheduler": ["cron-every-15-minutes-examples-time-zones"],
  "binary-converter": ["ultimate-binary-converter-guide"],
  "ip-subnet-calculator": ["ultimate-ip-subnet-mask-guide"],
  "speed-calculator": ["ultimate-speed-distance-time-guide"],
  "velocity-calculator": ["ultimate-velocity-kinematics-guide"],
  "password-generator": ["ultimate-password-security-guide"],
  "qr-code-generator": [
    "ultimate-guide-qr-code-design-branding",
    "static-vs-dynamic-qr-codes-business-guide",
    "qr-code-best-practices-scanning-guide",
    "how-to-create-qr-code-business-guide",
  ],
  "barcode-generator": [
    "ultimate-guide-barcode-symbologies-retail-logistics",
    "how-to-design-print-custom-barcode-labels-inventory",
    "importance-custom-fields-product-barcode-tagging-business",
  ],
};

export function getToolGuides(path: string) {
  const key = path.split("/")[2] ?? "";
  const slugs = toolGuideSlugs[key] ?? [];
  return blogPosts.filter((post) => slugs.includes(post.slug));
}
