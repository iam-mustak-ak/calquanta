// Homepage content model (server-only). Everything is derived from the existing
// tool registry, blog registry and calculation engines; nothing here is invented.
import { calculateCompoundInterest, calculateMortgage } from "@workspace/financial-engines";
import { calculateBMI } from "@workspace/health-fitness-engines";
import { getNavCategories } from "@/components/layout/nav-data";
import { toolGuideSlugs } from "@/data/guides";
import { blogPosts } from "@/data/posts";
import { toolsData, type Tool } from "@/data/tools";

const byHref = (href: string): Tool => {
    const tool = toolsData.find((entry) => entry.href === href);
    if (!tool) throw new Error(`Homepage references a missing calculator: ${href}`);
    return tool;
};

/**
 * Featured calculators. Same selection and order as the previous homepage, whose
 * comment recorded that it was ordered from Search Console data. That data is not
 * in the repository, so the section is labelled "Featured", with no popularity badges.
 */
export const featuredCalculators = [
    "/tools/date-calculator",
    "/tools/tip-calculator",
    "/tools/days-until-calculator",
    "/tools/pregnancy-due-date-calculator",
    "/tools/percentage-calculator",
    "/tools/hours-calculator",
    "/tools/mortgage-calculator",
    "/tools/home-affordability-calculator",
    "/tools/internet-speed-test",
].map(byHref);

/** A few quick links under the hero search. */
export const heroQuickLinks = [
    { label: "Mortgage", href: "/tools/mortgage-calculator" },
    { label: "Percentage", href: "/tools/percentage-calculator" },
    { label: "Date", href: "/tools/date-calculator" },
    { label: "BMI", href: "/tools/bmi-calculator" },
].map((link) => ({ ...link, title: byHref(link.href).title }));

// Category descriptions come from the previous homepage's "Choose a calculator for
// your question" section, so that useful copy is preserved.
const CATEGORY_COPY: Record<string, { icon: string; text: string; examples: string[] }> = {
    finance: {
        icon: "Banknote",
        text: "Compare loan payments, interest costs and savings growth. For a mortgage, include property tax and insurance when comparing the total monthly payment with principal and interest alone.",
        examples: ["/tools/mortgage-calculator", "/tools/salary-calculator", "/tools/compound-interest-calculator"],
    },
    health: {
        icon: "HeartPulse",
        text: "Estimate BMI, body composition, daily calorie needs and ideal-weight ranges. Treat these results as general estimates: individual health needs and clinical assessments can differ from a formula.",
        examples: ["/tools/bmi-calculator", "/tools/calorie-calculator", "/tools/pregnancy-due-date-calculator"],
    },
    time: {
        icon: "CalendarDays",
        text: "Find the interval between two dates, add time to a starting date, or check a weekday. Confirm whether your task includes the end date before using a duration for planning.",
        examples: ["/tools/date-calculator", "/tools/age-calculator", "/tools/hours-calculator"],
    },
    tech: {
        icon: "Cpu",
        text: "Calculate download times, convert number systems, plan subnets or create QR codes and barcodes. Check the required output format and test generated codes before printing a batch.",
        examples: ["/tools/ip-subnet-calculator", "/tools/password-generator", "/tools/qr-code-generator"],
    },
    science: {
        icon: "Beaker",
        text: "Convert temperature units or solve speed and motion problems. Keep units consistent and distinguish constant speed from constant acceleration when choosing a calculation.",
        examples: ["/tools/speed-calculator", "/tools/temperature-calculator", "/tools/unit-converter"],
    },
    education: {
        icon: "GraduationCap",
        text: "Calculate a credit-weighted GPA, the score you need on a final exam, or a percentage. Choose a grading scale that matches your school, and check its policy for repeated courses or grades excluded from the official average.",
        examples: ["/tools/gpa-calculator", "/tools/final-grade-calculator", "/tools/percentage-calculator"],
    },
};

/** The six real directory categories, with counts computed from the registry. */
export function getHomeCategories() {
    return getNavCategories().map((category) => {
        const copy = CATEGORY_COPY[category.slug];
        if (!copy) throw new Error(`Missing homepage copy for category ${category.slug}`);
        return {
            ...category,
            icon: copy.icon,
            text: copy.text,
            examples: copy.examples.map((href) => ({ href, title: byHref(href).title })),
        };
    });
}

/** Most recently published guides (by publication date), with the calculator each one supports. */
export function getLatestGuides(count = 3) {
    const toolForGuide = (slug: string) => {
        const toolSlug = Object.entries(toolGuideSlugs).find(([, slugs]) => slugs.includes(slug))?.[0];
        return toolSlug ? toolsData.find((tool) => tool.href === `/tools/${toolSlug}`) : undefined;
    };
    return [...blogPosts]
        .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title))
        .slice(0, count)
        .map((post) => {
            const tool = toolForGuide(post.slug);
            return { ...post, tool: tool ? { title: tool.title, href: tool.href } : undefined };
        });
}

const usd = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "USD" });

/**
 * Worked examples for the hero, calculated at build time by the same engines the
 * calculators use (values are covered by scripts/verify-engines.cjs known answers).
 */
export function getWorkedExamples() {
    const mortgage = calculateMortgage({ loanAmount: 300000, interestRate: 6.5, loanTermYears: 30, startDate: new Date(2026, 0, 1) });
    const growth = calculateCompoundInterest({ initialDeposit: 10000, monthlyContribution: 0, interestRate: 5, years: 10, compoundingFrequency: "monthly" });
    const bmi = calculateBMI({ weight: 70, height: 175, unit: "metric" });
    return [
        {
            label: "Monthly mortgage payment",
            inputs: "$300,000 loan · 6.5% · 30 years",
            value: usd(mortgage.monthlyPrincipalAndInterest),
            note: "principal and interest",
            href: "/tools/mortgage-calculator",
            linkText: "Mortgage Calculator",
        },
        {
            label: "Savings after 10 years",
            inputs: "$10,000 · 5% a year · monthly compounding",
            value: usd(growth.totalAmount),
            note: "no further deposits",
            href: "/tools/compound-interest-calculator",
            linkText: "Compound Interest Calculator",
        },
        {
            label: "Body mass index",
            inputs: "70 kg · 175 cm",
            value: bmi.bmi.toFixed(1),
            note: bmi.category.toLowerCase(),
            href: "/tools/bmi-calculator",
            linkText: "BMI Calculator",
        },
    ];
}

export const totalCalculators = toolsData.length;
