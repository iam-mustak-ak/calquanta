import { AdsterraResponsive } from "@/components/ads/AdsterraResponsive";
import { VelocityCalculator } from "@/components/calculators/VelocityCalculator";
import { VelocityCalculatorContent } from "@/components/calculators/VelocityCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateSecureJsonLdSchema } from "@/data/seo";


const toolItem = toolsData.find((t) => t.href.includes("/velocity-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function VelocityCalculatorPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Velocity & Kinematic Calculator",
        description:
            "A fast physics calculator to solve for velocity, acceleration, displacement, and time using standard cinematic equations.",
        brand: {
            "@type": "Brand",
            name: "CalQuanta",
        },
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
        },
    };

    return (
        <div className="bg-bg-light dark:bg-bg-dark min-h-screen flex flex-col font-sans">
            <script dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSecureJsonLdSchema(toolItem)) }} type="application/ld+json" />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />
            <main>
                <VelocityCalculator />
                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/velocity-calculator" />
                </div>
                <VelocityCalculatorContent />
            </main>
            <div className="max-w-4xl mx-auto px-6 mb-8"><AdsterraResponsive /></div>
            <Footer />
        </div>
    );
}
