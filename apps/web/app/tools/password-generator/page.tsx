import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { PasswordGenerator } from "@/components/calculators/PasswordGenerator";
import { PasswordGeneratorContent } from "@/components/calculators/PasswordGeneratorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateSecureJsonLdSchema } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/password-generator"));
export const metadata = getBaseSeoTags(toolItem);

export default function PasswordGeneratorPage() {
    const jsonLd = {
        ...generateSecureJsonLdSchema(toolItem),
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Password Generator",
        description:
            "Generate cryptographically secure random passwords with custom length and character types. Runs entirely in your browser.",
        url: "https://www.calquanta.com/tools/password-generator",
        applicationCategory: "SecurityApplication",
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
        },
    };

    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />
            <main className="flex-1">
                <ToolBreadcrumbs path="/tools/password-generator" title={toolItem?.title ?? "Calculator"} />
                <PasswordGenerator />

                <RelatedTools currentPath="/tools/password-generator" />

                <PasswordGeneratorContent />
            </main>

            <Footer />
        </div>
    );
}
