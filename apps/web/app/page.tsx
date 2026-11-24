import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import {
  CategorySection,
  FeaturedCalculators,
  HomeCTA,
  HomeFAQ,
  HomeHero,
  LatestGuides,
  WhyCalQuanta,
} from "@/components/home/HomeSections";
import { Metadata } from "next";

const OG_IMAGE = {
  url: "https://www.calquanta.com/og-image.png",
  width: 1200,
  height: 630,
  alt: "CalQuanta: free online calculators",
};

export const metadata: Metadata = {
  // Title, description and canonical are unchanged from the previous homepage.
  title: {
    absolute:
      "Free Online Calculators: Finance, Health & Math | CalQuanta",
  },
  description:
    "Free calculators for dates, tips, mortgages, due dates, percentages, hours worked and more. Instant results with clear formulas and practical guides.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "CalQuanta: Smart Calculators. Clearer Decisions.",
    description:
      "Free online calculators for finance, technology, mathematics, health and everyday life, with clear explanations of how each result is calculated.",
    type: "website",
    url: "https://www.calquanta.com",
    siteName: "CalQuanta",
    // Page-level openGraph replaces the layout's, so the image must be set here.
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "CalQuanta: Smart Calculators. Clearer Decisions.",
    description:
      "Free online calculators for finance, technology, mathematics, health and everyday life.",
    images: [OG_IMAGE.url],
  },
};

export default function Page() {
  // Same @id as the layout's WebSite node, so parsers merge them into one entity
  // (previously this page emitted a second, separate WebSite).
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://www.calquanta.com/#website",
    name: "CalQuanta",
    url: "https://www.calquanta.com",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://www.calquanta.com/tools?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <div className="flex min-h-screen flex-col bg-cq-bg font-cq-sans text-cq-text">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main className="flex-1">
        <HomeHero />
        <CategorySection />
        <FeaturedCalculators />
        <WhyCalQuanta />
        <LatestGuides />
        <HomeFAQ />
        <HomeCTA />
      </main>
      <Footer />
    </div>
  );
}
