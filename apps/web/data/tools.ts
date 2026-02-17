import {
    Banknote,
    BookOpen,
    Calculator,
    Car,
    Home,
    LineChart,
    LucideIcon,
    Scale,
    ShieldAlert,
    TableProperties,
    TrendingUp,
    Wallet,
} from "lucide-react";

export type ToolCategory =
    | "Loan"
    | "Analysis"
    | "Growth"
    | "Retirement"
    | "Stock"
    | "Safety"
    | "Tax";

export interface Tool {
    title: string;
    description: string;
    icon: LucideIcon;
    category: ToolCategory;
    href: string;
    rating?: boolean;
}

export const toolsData: Tool[] = [
    {
        title: "Salary Calculator",
        description:
            "Calculate your net pay with federal and state tax breakdowns for 2024.",
        icon: Banknote,
        category: "Tax",
        href: "/tools/salary-calculator",
    },
    {
        title: "Mortgage Calculator",
        description:
            "Calculate your monthly payments, interest, and payoff date for your home loan.",
        icon: Home,
        category: "Loan",
        href: "/tools/mortgage-calculator",
    },
    {
        title: "Auto Loan Estimator",
        description:
            "Plan your car purchase with breakdown of interest rates and trade-in values.",
        icon: Car,
        category: "Loan",
        href: "/tools/auto-loan-estimator",
    },
    {
        title: "Amortization Schedule",
        description:
            "Visualize your loan repayment timeline and see how much you pay in interest.",
        icon: TableProperties,
        category: "Analysis",
        href: "/tools/amortization-schedule",
    },
    {
        title: "Compound Interest",
        description:
            "See how your money grows over time with the power of compounding interest.",
        icon: LineChart,
        category: "Growth",
        href: "/tools/compound-interest-calculator",
    },
    {
        title: "401k Retirement Planner",
        description:
            "Project your retirement nest egg based on current contributions and market returns.",
        icon: Wallet,
        category: "Retirement",
        href: "/tools/401k-retirement-calculator",
        rating: true,
    },
    {
        title: "Stock Profit Calculator",
        description:
            "Calculate gains or losses on stock trades after accounting for broker commissions.",
        icon: TrendingUp,
        category: "Stock",
        href: "/tools/stock-profit-calculator",
    },
    {
        title: "Emergency Fund Calc",
        description:
            "Find out exactly how much you need to save to cover 3-6 months of expenses.",
        icon: ShieldAlert,
        category: "Safety",
        href: "/tools/emergency-fund-calculator",
    },
    {
        title: "Estate Tax Calculator",
        description:
            "Estimate Federal Estate Tax liability and inheritance for your heirs.",
        icon: Scale,
        category: "Safety",
        href: "/tools/estate-tax-calculator",
    },
    {
        title: "Finance Calculator (TVM)",
        description:
            "Standard 5-key TVM calculator to solve for PV, FV, PMT, N, or Interest Rate.",
        icon: Calculator,
        category: "Analysis",
        href: "/tools/finance-calculator",
    },
    {
        title: "Student Loan Calculator",
        description:
            "Calculate your monthly repayments and see how extra payments save you money.",
        icon: BookOpen,
        category: "Loan",
        href: "/tools/student-loan-calculator",
    },
    {
        title: "Student Loan Repayment",
        description:
            "Find out exactly when you'll be debt-free. Solve for time given your budget.",
        icon: Banknote,
        category: "Loan",
        href: "/tools/student-loan-repayment-calculator",
    },
];
