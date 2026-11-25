import { Tool } from "./tools";
import { blogPosts } from "./posts";
import { getToolSearchIntent } from "./search-intent";

/** Site-wide social sharing image (1200×630, served by app/og-image.png/route.tsx). */
export const SOCIAL_IMAGE = {
  url: "https://www.calquanta.com/og-image.png",
  width: 1200,
  height: 630,
  alt: "CalQuanta: free online calculators with the formulas shown",
};

export function getArticleDates(slug: string) {
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) throw new Error(`Missing article metadata: ${slug}`);
  return {
    datePublished: post.date,
    dateModified: post.updatedAt ?? post.date,
  };
}

// These pages have no verified reviews. Describe the page without emitting an
// incomplete SoftwareApplication rich-result item or inventing review data.
export function generateToolPageJsonLd(
  toolItem: Tool | undefined,
  overrides: { path?: string; name?: string; description?: string } = {},
) {
  if (!toolItem) return null;

  const url = `https://www.calquanta.com${overrides.path ?? toolItem.href}`;
  const intent = getToolSearchIntent(toolItem.href);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: overrides.name ?? toolItem.title,
    description: overrides.description ?? intent?.description ?? toolItem.description,
    inLanguage: "en",
    isAccessibleForFree: true,
    isPartOf: {
      "@id": "https://www.calquanta.com/#website",
    },
    publisher: {
      "@id": "https://www.calquanta.com/#organization",
    },
  };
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
    // Page-specific terms instead of the site-wide list inherited from the root layout.
    keywords: intent ? [intent.primaryKeyword, ...intent.secondaryKeywords] : undefined,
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
