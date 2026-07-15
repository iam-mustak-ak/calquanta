import { AdsterraResponsive } from "@/components/ads/AdsterraResponsive";
import { QrCodeGenerator } from "@/components/calculators/QrCodeGenerator";
import { QrCodeGeneratorContent } from "@/components/calculators/QrCodeGeneratorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateSecureJsonLdSchema } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/qr-code-generator"));

export const metadata = getBaseSeoTags(toolItem);

export default function QrCodeGeneratorPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "QR Code Generator",
        description:
            "Create modern, customizable QR codes with custom colors, templates, and your own logo. Supports PNG, SVG, and PDF exports.",
        url: "https://www.calquanta.com/tools/qr-code-generator",
        applicationCategory: "DesignApplication",
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
        },
    };

    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <script dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSecureJsonLdSchema(toolItem)) }} type="application/ld+json" />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />
            <main className="flex-1">
                <QrCodeGenerator />

                <div className="max-w-4xl mx-auto px-6 mt-12 print:hidden">
                    <AdsterraResponsive />
                </div>

                <RelatedTools currentPath="/tools/qr-code-generator" />

                <QrCodeGeneratorContent />
            </main>
            <div className="max-w-4xl mx-auto px-6">
                <AdsterraResponsive />
            </div>
            <div className="max-w-4xl mx-auto px-6 mb-8"><AdsterraResponsive /></div>
            <Footer />
        </div>
    );
}
