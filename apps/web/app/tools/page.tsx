import { SOCIAL_IMAGE } from "@/data/seo";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { ToolsBrowser } from "@/components/tools/ToolsBrowser";
import { SectorGuide } from "@/components/tools/SectorGuide";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";

// Internal search results (?q=) are noindex, follow: they repeat listings already indexed at the canonical URL.
// Sector views stay indexable and canonicalise to /tools.
export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const { q } = await searchParams;
  return typeof q === "string" && q.trim() ? { ...baseMetadata, robots: { index: false, follow: true } } : baseMetadata;
}

const baseMetadata: Metadata = {
  title: "Universal Calculator Directory | Finance, Health, Date & Time",
  description:
    "Browse our complete collection of free online calculators. From mortgage planning to fitness tracking and date calculations.",
  alternates: {
    canonical: "/tools",
  },
  openGraph: {
      images: [SOCIAL_IMAGE],
    title: "CalQuanta Universal Tools Directory",
    description: "Complete suite of professional calculators for every need.",
    type: "website",
    url: "https://www.calquanta.com/tools",
  },
};

export default async function ToolsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const filters = Object.fromEntries(
    Object.entries(query).flatMap(([key, value]) =>
      typeof value === "string" ? [[key, value]] : [],
    ),
  );
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Free Online Calculator Directory",
    description:
      "Calculators for finance, health, dates, science, and technology.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: toolsData.map((tool, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: tool.title,
        url: `https://www.calquanta.com${tool.href}`,
      })),
    },
  };

  return (
    <div className="cq-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main className="flex flex-1">
        <ToolsBrowser filters={filters} sectorGuide={<SectorGuide sector={filters.sector} />} />
      </main>

      <Footer />
    </div>
  );
}
