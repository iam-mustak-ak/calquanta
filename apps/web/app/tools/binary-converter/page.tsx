import { AdsterraResponsive } from "@/components/ads/AdsterraResponsive";
import { BinaryConverter } from "@/components/calculators/BinaryConverter";
import { BinaryConverterContent } from "@/components/calculators/BinaryConverterContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateSecureJsonLdSchema } from "@/data/seo";


const toolItem = toolsData.find((t) => t.href.includes("/binary-converter"));
export const metadata = getBaseSeoTags(toolItem);

export default function Page() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <script dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSecureJsonLdSchema(toolItem)) }} type="application/ld+json" />
            <Header />
            <main className="flex-1">
                <BinaryConverter />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <AdsterraResponsive />
                    <RelatedTools currentPath="/tools/binary-converter" />
                </div>
                <BinaryConverterContent />
            </main>
            <div className="max-w-4xl mx-auto px-6">
                <AdsterraResponsive />
            </div>
            <div className="max-w-4xl mx-auto px-6 mb-8"><AdsterraResponsive /></div>
            <Footer />
        </div>
    );
}
