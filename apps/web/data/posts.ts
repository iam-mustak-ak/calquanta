export interface BlogPost {
    title: string;
    description: string;
    slug: string; // The URL part: /blog/[slug] - in this case '401k-retirement-calculator-guide'
    date: string;
    author: string;
    category: string;
    readTime: string;
    imageUrl?: string; // Optional cover image
}

export const blogPosts: BlogPost[] = [
    {
        title: "2024 401(k) Contribution Limits: How Much Can You Save?",
        description:
            "The IRS has increased 401(k) contribution limits for 2024. Learn the new maximums, catch-up contributions, and strategies to maximize your tax-advantaged savings.",
        slug: "2024-401k-contribution-limits",
        date: "2024-02-19",
        author: "CalQuanta Team",
        category: "Retirement Planning",
        readTime: "5 min read",
    },
    {
        title: "How to Maximize Your Retirement Savings with Our 401(k) Calculator",
        description:
            "Learn how to use our 401(k) calculator to plan your retirement. Understand employer matching, compound interest, and strategies to grow your nest egg.",
        slug: "401k-retirement-calculator-guide",
        date: "2024-02-19",
        author: "CalQuanta Team",
        category: "Retirement Planning",
        readTime: "8 min read",
    },
    {
        title: "5 Steps to Retire a Millionaire Using a 401(k) Calculator",
        description:
            "Becoming a 401(k) millionaire is math, not magic. Follow these 5 proven steps and use our calculator to map your path to financial independence.",
        slug: "5-steps-to-retire-millionaire-with-401k-calculator",
        date: "2024-02-20",
        author: "CalQuanta Team",
        category: "Wealth Building",
        readTime: "6 min read",
    },
    {
        title: "The Ultimate Guide to Age Calculation: Understanding Chronological Age and Life Milestones",
        description:
            "How old are you exactly? Beyond years and months, learn about chronological age, the impact of leap years, and how to track your life milestones with precision.",
        slug: "ultimate-age-calculator-guide",
        date: "2024-02-20",
        author: "CalQuanta Team",
        category: "Personal Productivity",
        readTime: "12 min read",
    },
    {
        title: "Understanding Amortization: The Comprehensive Guide to Loan Repayment and Interest Savings",
        description:
            "Stop wondering where your monthly payment goes. Learn how amortization works, how to read an amortization schedule, and strategy to save thousands in interest.",
        slug: "understanding-amortization-schedules-guide",
        date: "2024-02-20",
        author: "CalQuanta Team",
        category: "Personal Finance",
        readTime: "15 min read",
    },
    {
        title: "The Ultimate Guide to Auto Loan Estimators: Mastering Your Car Purchase",
        description:
            "Don't walk into a dealership blind. Learn how to use data and mathematics to negotiate the best car loan and save thousands in hidden interest costs.",
        slug: "ultimate-auto-loan-estimator-guide",
        date: "2024-02-20",
        author: "CalQuanta Team",
        category: "Personal Finance",
        readTime: "18 min read",
    },
];
