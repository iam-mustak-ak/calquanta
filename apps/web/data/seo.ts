import { Tool } from "./tools";
import { blogPosts } from "./posts";
import { getToolSearchIntent } from "./search-intent";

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

  const intent = getToolSearchIntent(toolItem.href);
  const canonicalUrl = toolItem.href;
  const pageTitle = intent?.title ?? `${toolItem.title} | Free Online Tool`;
  const description = intent?.description ?? toolItem.description;

  return {
    title: pageTitle,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${pageTitle} | CalQuanta`,
      description,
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
      description,
      images: ["https://www.calquanta.com/og-image.png"],
    },
  };
}
