import { Tool } from "./tools";
import { blogPosts } from "./posts";

const toolTitles: Record<string, string> = {
  "/tools/finance-calculator":
    "TVM Calculator: Present Value, Future Value & Payments",
  "/tools/mortgage-calculator":
    "Mortgage Calculator with Taxes, Insurance & PMI",
  "/tools/auto-loan-estimator":
    "Auto Loan Calculator: Payments, Tax & Trade-In",
  "/tools/amortization-schedule":
    "Amortization Calculator & Loan Payment Schedule",
  "/tools/compound-interest-calculator":
    "Compound Interest Calculator with Monthly Contributions",
  "/tools/401k-retirement-calculator":
    "401(k) Calculator: Retirement Savings & Employer Match",
  "/tools/student-loan-repayment-calculator":
    "Student Loan Repayment Calculator: Extra Payments",
  "/tools/credit-card-payoff-calculator":
    "Credit Card Payoff Calculator: Payment & Payoff Date",
  "/tools/emergency-fund-calculator":
    "Emergency Fund Calculator: Savings Goal & Shortfall",
  "/tools/date-duration-calculator":
    "Date Duration Calculator: Days Between Two Dates",
  "/tools/ip-subnet-calculator":
    "IP Subnet Calculator: IPv4, IPv6 & CIDR Ranges",
  "/tools/calorie-calculator": "Calorie Calculator: Daily Calories, BMR & TDEE",
  "/tools/bmi-calculator": "BMI Calculator: Metric & US Units",
  "/tools/roth-ira-calculator": "Roth IRA Calculator: Contributions & Growth",
  "/tools/estate-tax-calculator":
    "Estate Tax Calculator: Federal Exemption & Estimate",
};

export function getArticleDates(slug: string) {
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) throw new Error(`Missing article metadata: ${slug}`);
  return {
    datePublished: post.date,
    dateModified: post.updatedAt ?? post.date,
  };
}

export function generateSecureJsonLdSchema(toolItem: Tool | undefined) {
  if (!toolItem) return null;

  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `https://www.calquanta.com${toolItem.href}#calculator`,
    name: `${toolItem.title} - CalQuanta`,
    description: toolItem.description,
    applicationCategory: getCategoryMapping(toolItem.domain),
    operatingSystem: "All Modern Web Browsers",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    url: `https://www.calquanta.com${toolItem.href}`,
    author: {
      "@type": "Organization",
      name: "CalQuanta Systems Inc.",
      url: "https://www.calquanta.com",
    },
    publisher: {
      "@type": "Organization",
      name: "CalQuanta Systems Inc.",
      url: "https://www.calquanta.com",
    },
  };
}

function getCategoryMapping(domain: string) {
  switch (domain) {
    case "Personal Finance":
      return "FinanceApplication";
    case "Health & Fitness":
      return "HealthApplication";
    case "Date & Time":
    case "Science":
    case "Technology":
    case "Education":
      return "UtilityApplication";
    default:
      return "WebApplication";
  }
}

import { Metadata } from "next";

export function generateBreadcrumbJsonLd(
  items: { name: string; url: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http")
        ? item.url
        : `https://www.calquanta.com${item.url}`,
    })),
  };
}

export function getBaseSeoTags(toolItem: Tool | undefined): Metadata {
  if (!toolItem) return {};

  const keywordsList = [
    toolItem.title.toLowerCase(),
    "calculator",
    "free " + toolItem.title.toLowerCase(),
    "online " + toolItem.title.toLowerCase(),
    toolItem.domain.toLowerCase() + " calculator",
    toolItem.category.toLowerCase() + " tools",
  ].join(", ");

  const canonicalUrl = toolItem.href;
  const pageTitle =
    toolTitles[toolItem.href] ?? `${toolItem.title} | Free Online Tool`;

  return {
    title: pageTitle,
    description: toolItem.description,
    keywords: keywordsList,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${pageTitle} | CalQuanta`,
      description: toolItem.description,
      type: "website",
      url: `https://www.calquanta.com${toolItem.href}`,
      siteName: "CalQuanta",
      images: [
        {
          url: "https://www.calquanta.com/og-image.png",
          width: 1200,
          height: 630,
          alt: `${toolItem.title} - CalQuanta`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${pageTitle} | CalQuanta`,
      description: toolItem.description,
      images: ["https://www.calquanta.com/og-image.png"],
    },
  };
}
