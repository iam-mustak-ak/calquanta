import { Tool } from "./tools";

export function generateSecureJsonLdSchema(toolItem: Tool | undefined) {
    if (!toolItem) return null;

    return {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: toolItem.title,
        description: toolItem.description,
        applicationCategory: getCategoryMapping(toolItem.domain),
        operatingSystem: "Web",
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
        },
        url: `https://www.calquanta.com${toolItem.href}`,
        author: {
            "@type": "Organization",
            name: "CalQuanta",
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

    return {
        title: `${toolItem.title} | Free Online Calculator | CalQuanta`,
        description: toolItem.description,
        keywords: keywordsList,
        alternates: {
            canonical: toolItem.href,
        },
        openGraph: {
            title: `${toolItem.title} | CalQuanta`,
            description: toolItem.description,
            type: "website",
            url: `https://www.calquanta.com${toolItem.href}`,
            siteName: "CalQuanta",
        },
        twitter: {
            card: "summary_large_image",
            title: `${toolItem.title} | CalQuanta`,
            description: toolItem.description,
        },
    };
}
