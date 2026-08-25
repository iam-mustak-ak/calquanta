import { Tool } from "./tools";

export function generateSecureJsonLdSchema(toolItem: Tool | undefined) {
    if (!toolItem) return null;

    return {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: `${toolItem.title} - CalQuanta`,
        description: toolItem.description,
        applicationCategory: getCategoryMapping(toolItem.domain),
        operatingSystem: "All Modern Web Browsers",
        softwareVersion: "2026.1",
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

export function generateBreadcrumbJsonLd(items: { name: string; url: string }[]) {
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: item.url.startsWith("http") ? item.url : `https://www.calquanta.com${item.url}`,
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
        "2026 calculator",
    ].join(", ");

    const canonicalUrl = toolItem.href;
    const pageTitle = `${toolItem.title} 2026 | Free Online Calculator | CalQuanta`;

    return {
        title: pageTitle,
        description: toolItem.description,
        keywords: keywordsList,
        alternates: {
            canonical: canonicalUrl,
        },
        openGraph: {
            title: pageTitle,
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
            title: pageTitle,
            description: toolItem.description,
            images: ["https://www.calquanta.com/og-image.png"],
        },
    };
}
