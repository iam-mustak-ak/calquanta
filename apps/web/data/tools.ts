import { getToolSearchIntent } from "./search-intent";
import {
    Activity,
    Banknote,
    BookOpen,
    Calculator,
    Calendar,
    CalendarClock,
    CalendarDays,
    CalendarPlus,
    Car,
    Clock,
    CreditCard,
    Dumbbell,
    GraduationCap,
    Gauge,
    Home,
    KeyRound,
    LineChart,
    LucideIcon,
    Network,
    PiggyBank,
    Receipt,
    Scale,
    Server,
    ShieldAlert,
    TableProperties,
    Terminal,
    TrendingUp,
    Wallet,
    Wifi,
    QrCode,
    Barcode,
    Type,
    Baby,
    CalendarHeart,
    Hourglass,
    Timer,
    House,
    ClipboardCheck,
    Percent,
    HandCoins,
    ArrowLeftRight,
    Footprints,
    Ruler,
    AlarmClock,
    Braces,
    FileCode,
    Fingerprint,
    Palette,
    FileCode2,
    FileText,
    BadgePercent,
    Tag,
    Divide,
    Sigma,
} from "lucide-react";

export type ToolDomain =
    | "Personal Finance"
    | "Health & Fitness"
    | "Date & Time"
    | "Science"
    | "Technology"
    | "Education";

export type ToolCategory =
    | "Loan"
    | "Analysis"
    | "Growth"
    | "Retirement"
    | "Stock"
    | "Safety"
    | "Tax"
    | "Fitness"
    | "Time"
    | "Physics"
    | "Network"
    | "Scheduler"
    | "Dining"
    | "Education"
    | "Security"
    | "Writing"
    | "Pregnancy"
    | "Math"
    | "Conversion"
    | "Developer";

export interface Tool {
    title: string;
    description: string;
    icon: LucideIcon;
    domain: ToolDomain;
    category: ToolCategory;
    href: string;
    rating?: boolean;
}

const baseToolsData: Tool[] = [
    // --- Personal Finance ---
    {
        title: "Salary Calculator",
        description:
            "Calculate your net pay with federal and state tax breakdowns for 2026.",
        icon: Banknote,
        domain: "Personal Finance",
        category: "Tax",
        href: "/tools/salary-calculator",
    },
    {
        title: "Income Tax Calculator",
        description:
            "Estimate 2027 or 2026 federal income tax with IRS brackets, standard deduction and child tax credit.",
        icon: Receipt,
        domain: "Personal Finance",
        category: "Tax",
        href: "/tools/income-tax-calculator",
    },
    {
        title: "Capital Gains Tax Calculator",
        description:
            "Estimate tax on selling stocks, crypto or property with 2026 and 2027 long-term and short-term rates.",
        icon: TrendingUp,
        domain: "Personal Finance",
        category: "Tax",
        href: "/tools/capital-gains-tax-calculator",
    },
    {
        title: "Sales Tax Calculator",
        description:
            "Add sales tax to a price or reverse it out of a total, with 2026 state and average local rates for every state.",
        icon: Receipt,
        domain: "Personal Finance",
        category: "Tax",
        href: "/tools/sales-tax-calculator",
    },
    {
        title: "Hourly to Salary Calculator",
        description:
            "Convert hourly pay to annual salary and back, with daily, weekly, biweekly and monthly amounts.",
        icon: ArrowLeftRight,
        domain: "Personal Finance",
        category: "Tax",
        href: "/tools/hourly-to-salary-calculator",
    },
    {
        title: "Mortgage Calculator",
        description:
            "Calculate your monthly payments, interest, and payoff date for your home loan.",
        icon: Home,
        domain: "Personal Finance",
        category: "Loan",
        href: "/tools/mortgage-calculator",
    },
    {
        title: "Home Affordability Calculator",
        description:
            "Estimate how much house you can afford from income, debts and down payment using 28/36 DTI rules.",
        icon: House,
        domain: "Personal Finance",
        category: "Loan",
        href: "/tools/home-affordability-calculator",
    },
    {
        title: "Auto Loan Estimator",
        description:
            "Plan your car purchase with breakdown of interest rates and trade-in values.",
        icon: Car,
        domain: "Personal Finance",
        category: "Loan",
        href: "/tools/auto-loan-estimator",
    },
    {
        title: "Personal Loan Calculator",
        description:
            "Monthly payment, total interest and true APR with origination fees, plus a yearly payoff schedule.",
        icon: HandCoins,
        domain: "Personal Finance",
        category: "Loan",
        href: "/tools/personal-loan-calculator",
    },
    {
        title: "Amortization Schedule",
        description:
            "Visualize your loan repayment timeline and see how much you pay in interest.",
        icon: TableProperties,
        domain: "Personal Finance",
        category: "Analysis",
        href: "/tools/amortization-schedule",
    },
    {
        title: "Compound Interest",
        description:
            "See how your money grows over time with the power of compounding interest.",
        icon: LineChart,
        domain: "Personal Finance",
        category: "Growth",
        href: "/tools/compound-interest-calculator",
    },
    {
        title: "CD Calculator",
        description:
            "Calculate CD interest and balance at maturity from deposit, APY and term, with interest after tax.",
        icon: PiggyBank,
        domain: "Personal Finance",
        category: "Growth",
        href: "/tools/cd-calculator",
    },
    {
        title: "401k Retirement Planner",
        description:
            "Project your retirement nest egg based on current contributions and market returns.",
        icon: Wallet,
        domain: "Personal Finance",
        category: "Retirement",
        href: "/tools/401k-retirement-calculator",
        rating: true,
    },
    {
        title: "Roth IRA Calculator",
        description:
            "Calculate your future Roth IRA balance and see the power of tax-free growth.",
        icon: PiggyBank,
        domain: "Personal Finance",
        category: "Retirement",
        href: "/tools/roth-ira-calculator",
    },
    {
        title: "Stock Profit Calculator",
        description:
            "Calculate gains or losses on stock trades after accounting for broker commissions.",
        icon: TrendingUp,
        domain: "Personal Finance",
        category: "Stock",
        href: "/tools/stock-profit-calculator",
    },
    {
        title: "Profit Margin Calculator",
        description:
            "Calculate gross profit margin and markup from cost and price, or set a price for a target margin or markup.",
        icon: BadgePercent,
        domain: "Personal Finance",
        category: "Analysis",
        href: "/tools/margin-calculator",
    },
    {
        title: "Emergency Fund Calc",
        description:
            "Find out exactly how much you need to save to cover 3-6 months of expenses.",
        icon: ShieldAlert,
        domain: "Personal Finance",
        category: "Safety",
        href: "/tools/emergency-fund-calculator",
    },
    {
        title: "Estate Tax Calculator",
        description:
            "Estimate Federal Estate Tax liability and inheritance for your heirs.",
        icon: Scale,
        domain: "Personal Finance",
        category: "Safety",
        href: "/tools/estate-tax-calculator",
    },
    {
        title: "Finance Calculator (TVM)",
        description:
            "Standard 5-key TVM calculator to solve for PV, FV, PMT, N, or Interest Rate.",
        icon: Calculator,
        domain: "Personal Finance",
        category: "Analysis",
        href: "/tools/finance-calculator",
    },
    {
        title: "Student Loan Calculator",
        description:
            "Calculate your monthly repayments and see how extra payments save you money.",
        icon: BookOpen,
        domain: "Personal Finance",
        category: "Loan",
        href: "/tools/student-loan-calculator",
    },
    {
        title: "Student Loan Repayment",
        description:
            "Find out exactly when you'll be debt-free. Solve for time given your budget.",
        icon: Banknote,
        domain: "Personal Finance",
        category: "Loan",
        href: "/tools/student-loan-repayment-calculator",
    },
    {
        title: "Credit Card Payoff",
        description:
            "Plan your path to debt freedom with a detailed credit card payoff schedule and interest analysis.",
        icon: CreditCard,
        domain: "Personal Finance",
        category: "Analysis",
        href: "/tools/credit-card-payoff-calculator",
    },
    {
        title: "Debt Snowball & Avalanche Calculator",
        description:
            "Compare debt snowball and avalanche payoff plans: debt-free date, total interest and payoff order for all your debts.",
        icon: CreditCard,
        domain: "Personal Finance",
        category: "Analysis",
        href: "/tools/debt-payoff-calculator",
    },
    {
        title: "Inflation Calculator",
        description:
            "Calculate how inflation erodes your purchasing power and estimate future costs of living.",
        icon: TrendingUp,
        domain: "Personal Finance",
        category: "Analysis",
        href: "/tools/inflation-calculator",
    },
    {
        title: "Tip Calculator",
        description:
            "Calculate the tip and split the total bill equally among any number of people in seconds.",
        icon: Receipt,
        domain: "Personal Finance",
        category: "Dining",
        href: "/tools/tip-calculator",
    },

    // --- Health & Fitness ---
    {
        title: "BMI Calculator",
        description:
            "Calculate your Body Mass Index (BMI) to understand your weight category.",
        icon: Activity,
        domain: "Health & Fitness",
        category: "Fitness",
        href: "/tools/bmi-calculator",
    },
    {
        title: "Calorie Calculator",
        description:
            "Estimate effective daily calorie needs for weight maintenance or loss.",
        icon: Dumbbell,
        domain: "Health & Fitness",
        category: "Fitness",
        href: "/tools/calorie-calculator",
    },
    {
        title: "Macro Calculator",
        description:
            "Calculate daily protein, carbs and fat in grams for weight loss, maintenance or muscle gain.",
        icon: Activity,
        domain: "Health & Fitness",
        category: "Fitness",
        href: "/tools/macro-calculator",
    },
    {
        title: "BMR Calculator",
        description:
            "Calculate your basal metabolic rate with Mifflin-St Jeor, Harris-Benedict and Katch-McArdle, plus daily calories by activity.",
        icon: Activity,
        domain: "Health & Fitness",
        category: "Fitness",
        href: "/tools/bmr-calculator",
    },
    {
        title: "Pace Calculator",
        description:
            "Running pace, finish time or distance in km or miles, with race predictions and splits.",
        icon: Footprints,
        domain: "Health & Fitness",
        category: "Fitness",
        href: "/tools/pace-calculator",
    },
    {
        title: "Body Fat Calculator",
        description:
            "Estimate your body fat percentage using the U.S. Navy Method.",
        icon: Scale,
        domain: "Health & Fitness",
        category: "Fitness",
        href: "/tools/body-fat-calculator",
    },
    {
        title: "Ideal Weight Calculator",
        description:
            "Calculate your ideal body weight based on popular medical formulas and your body frame size.",
        icon: Scale,
        domain: "Health & Fitness",
        category: "Fitness",
        href: "/tools/ideal-weight-calculator",
    },
    {
        title: "Pregnancy Due Date Calculator",
        description:
            "Estimate your due date from your last period, conception or IVF transfer, with weeks pregnant and trimester.",
        icon: Baby,
        domain: "Health & Fitness",
        category: "Pregnancy",
        href: "/tools/pregnancy-due-date-calculator",
    },
    {
        title: "Ovulation Calculator",
        description:
            "Estimate your ovulation date, fertile window and next period for the next six cycles.",
        icon: CalendarHeart,
        domain: "Health & Fitness",
        category: "Pregnancy",
        href: "/tools/ovulation-calculator",
    },

    {
        title: "GPA Calculator",
        description:
            "Calculate your weighted cumulative GPA from multiple courses. Supports 4.0, 4.33, and percentage scales.",
        icon: GraduationCap,
        domain: "Education",
        category: "Education",
        href: "/tools/gpa-calculator",
    },
    {
        title: "Final Grade Calculator",
        description:
            "Find the score you need on your final exam to reach your target class grade.",
        icon: ClipboardCheck,
        domain: "Education",
        category: "Education",
        href: "/tools/final-grade-calculator",
    },
    {
        title: "Grade Calculator",
        description:
            "Calculate your current class grade from weighted categories or total points, with letter grade and GPA points.",
        icon: ClipboardCheck,
        domain: "Education",
        category: "Education",
        href: "/tools/grade-calculator",
    },
    {
        title: "Percentage Calculator",
        description:
            "Percent of a number, percentage change, percentage difference and reverse percentages in one place.",
        icon: Percent,
        domain: "Education",
        category: "Math",
        href: "/tools/percentage-calculator",
    },
    {
        title: "Discount Calculator",
        description:
            "Find the sale price and savings for any percent off, with stacked discounts, coupons and sales tax.",
        icon: Tag,
        domain: "Education",
        category: "Math",
        href: "/tools/discount-calculator",
    },
    {
        title: "Fraction Calculator",
        description:
            "Add, subtract, multiply and divide fractions and mixed numbers, with the answer simplified and every step shown.",
        icon: Divide,
        domain: "Education",
        category: "Math",
        href: "/tools/fraction-calculator",
    },
    {
        title: "Standard Deviation Calculator",
        description:
            "Calculate sample and population standard deviation, variance, mean, median, mode and range from a list of numbers.",
        icon: Sigma,
        domain: "Education",
        category: "Math",
        href: "/tools/standard-deviation-calculator",
    },
    {
        title: "Word Counter",
        description:
            "Count words, characters, sentences and paragraphs, with reading time and keyword density.",
        icon: Type,
        domain: "Education",
        category: "Writing",
        href: "/tools/word-counter",
    },

    // --- Date & Time ---
    {
        title: "Date Duration",
        description:
            "Calculate the number of days, weeks, and months between two dates.",
        icon: CalendarClock,
        domain: "Date & Time",
        category: "Time",
        href: "/tools/date-duration-calculator",
    },
    {
        title: "Business Days Calculator",
        description:
            "Count working days between dates or add business days, with optional observed U.S. federal holidays.",
        icon: CalendarDays,
        domain: "Date & Time",
        category: "Time",
        href: "/tools/business-days-calculator",
    },
    {
        title: "Days Until Calculator",
        description:
            "Count the days left until any date or holiday, with a live countdown, weeks, months and weekdays.",
        icon: Hourglass,
        domain: "Date & Time",
        category: "Time",
        href: "/tools/days-until-calculator",
    },
    {
        title: "Age Calculator",
        description:
            "Find your exact age in years, months and days, and see your next birthday countdown.",
        icon: Calendar,
        domain: "Date & Time",
        category: "Time",
        href: "/tools/age-calculator",
    },
    {
        title: "Time Calculator",
        description:
            "Subtract times, add hours/minutes/seconds, and calculate duration between timestamps.",
        icon: Clock,
        domain: "Date & Time",
        category: "Time",
        href: "/tools/time-calculator",
    },
    {
        title: "Military Time Converter",
        description:
            "Convert military (24-hour) time to standard AM/PM time and back, with a full military time chart.",
        icon: Clock,
        domain: "Date & Time",
        category: "Time",
        href: "/tools/military-time-converter",
    },
    {
        title: "Hours Calculator",
        description:
            "Weekly time card: add up hours worked with breaks, overtime and gross pay.",
        icon: Timer,
        domain: "Date & Time",
        category: "Time",
        href: "/tools/hours-calculator",
    },
    {
        title: "Date Calculator",
        description:
            "Add or subtract days, weeks, months, and years from any specific calendar date.",
        icon: CalendarPlus,
        domain: "Date & Time",
        category: "Time",
        href: "/tools/date-calculator",
    },
    {
        title: "Day of the Week Calculator",
        description:
            "Find exactly what day of the week a date falls on, alongside leap-year status.",
        icon: CalendarDays,
        domain: "Date & Time",
        category: "Time",
        href: "/tools/day-of-week-calculator",
    },

    // --- Technology ---
    {
        title: "Cron Job Scheduler",
        description:
            "Build, validate, and understand cron expressions with a visual builder, humanreadable descriptions, and next-run previews.",
        icon: Terminal,
        domain: "Technology",
        category: "Scheduler",
        href: "/tools/cron-job-scheduler",
        rating: true,
    },
    {
        title: "Bandwidth Calculator",
        description:
            "Calculate download time for files based on your internet speed.",
        icon: Wifi,
        domain: "Technology",
        category: "Network",
        href: "/tools/bandwidth-calculator",
    },
    {
        title: "Internet Speed Test",
        description:
            "Test your download speed, upload speed, ping and jitter in your browser.",
        icon: Gauge,
        domain: "Technology",
        category: "Network",
        href: "/tools/internet-speed-test",
    },
    {
        title: "Binary Converter",
        description: "Convert text or numbers to binary code and back.",
        icon: Server,
        domain: "Technology",
        category: "Network",
        href: "/tools/binary-converter",
    },
    {
        title: "IP Subnet Calculator",
        description:
            "Calculate range, netmask, and more from an IP address and CIDR.",
        icon: Network,
        domain: "Technology",
        category: "Network",
        href: "/tools/ip-subnet-calculator",
    },
    {
        title: "Unix Timestamp Converter",
        description:
            "Convert Unix epoch timestamps to dates and back, with seconds and milliseconds detected automatically.",
        icon: AlarmClock,
        domain: "Technology",
        category: "Developer",
        href: "/tools/unix-timestamp-converter",
    },
    {
        title: "JSON Formatter",
        description:
            "Beautify, validate and minify JSON with line and column error messages. Runs in your browser.",
        icon: Braces,
        domain: "Technology",
        category: "Developer",
        href: "/tools/json-formatter",
    },
    {
        title: "Base64 Encoder & Decoder",
        description:
            "Encode text to Base64 or decode it back, with UTF-8 and URL-safe Base64 support.",
        icon: FileCode,
        domain: "Technology",
        category: "Developer",
        href: "/tools/base64-encoder-decoder",
    },
    {
        title: "UUID Generator",
        description:
            "Generate v4 random or v7 time-ordered UUIDs in bulk with secure browser randomness.",
        icon: Fingerprint,
        domain: "Technology",
        category: "Developer",
        href: "/tools/uuid-generator",
    },
    {
        title: "Color Converter",
        description:
            "Convert HEX, RGB, HSL, HSV and CMYK colors, with WCAG contrast checks and tints.",
        icon: Palette,
        domain: "Technology",
        category: "Developer",
        href: "/tools/color-converter",
    },
    {
        title: "Markdown to HTML Converter",
        description:
            "Convert Markdown (GFM) to clean HTML with a live preview, copy and .html download.",
        icon: FileCode2,
        domain: "Technology",
        category: "Developer",
        href: "/tools/markdown-to-html",
    },
    {
        title: "Markdown to Text Converter",
        description:
            "Strip Markdown formatting to clean plain text, keeping lists and tables readable.",
        icon: FileText,
        domain: "Technology",
        category: "Developer",
        href: "/tools/markdown-to-text",
    },
    // --- Science ---
    {
        title: "Speed Calculator",
        description:
            "Calculate speed, distance, or time with support for various units like km/h, mph, and knots.",
        icon: Gauge,
        domain: "Science",
        category: "Physics",
        href: "/tools/speed-calculator",
    },
    {
        title: "Temperature Calculator",
        description:
            "Convert between Celsius, Fahrenheit, Kelvin, and Rankine with instant precision.",
        icon: Activity,
        domain: "Science",
        category: "Physics",
        href: "/tools/temperature-calculator",
    },
    {
        title: "Unit Converter",
        description:
            "Convert length, weight, volume, area, speed and data units with exact conversion factors.",
        icon: Ruler,
        domain: "Science",
        category: "Conversion",
        href: "/tools/unit-converter",
    },
    {
        title: "Velocity Calculator",
        description:
            "Solve for initial velocity, final velocity, acceleration, time, and displacement.",
        icon: Activity, // You might want to import 'Move' from lucide-react at the top if it's not and use Move instead. Let me just use Activity for now since it's imported.
        domain: "Science",
        category: "Physics",
        href: "/tools/velocity-calculator",
    },
    {
        title: "Password Generator",
        description:
            "Generate cryptographically secure random passwords with custom length and character types. Runs entirely in your browser.",
        icon: KeyRound,
        domain: "Technology",
        category: "Security",
        href: "/tools/password-generator",
        rating: true,
    },
    {
        title: "QR Code Generator",
        description:
            "Create modern, customizable QR codes with custom colors, templates, and your own logo.",
        icon: QrCode,
        domain: "Technology",
        category: "Security",
        href: "/tools/qr-code-generator",
        rating: true,
    },
    {
        title: "Barcode Generator",
        description:
            "Generate modern, customizable barcode labels for products, business, or inventory. Support custom fields and local storage.",
        icon: Barcode,
        domain: "Technology",
        category: "Security",
        href: "/tools/barcode-generator",
        rating: true,
    },
];


// Directory cards and tool metadata describe the same supported task.
export const toolsData: Tool[] = baseToolsData.map((tool) => ({
    ...tool,
    description: getToolSearchIntent(tool.href)?.description ?? tool.description,
}));
