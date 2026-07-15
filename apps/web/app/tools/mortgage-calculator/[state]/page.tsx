import { AdsterraResponsive } from "@/components/ads/AdsterraResponsive";
import { MortgageCalculator } from "@/components/calculators/MortgageCalculator";
import { MortgageCalculatorContent } from "@/components/calculators/MortgageCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { mortgageFaqs } from "@/data/mortgage-faqs";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateSecureJsonLdSchema } from "@/data/seo";
import { statesData } from "@/data/states";
import { notFound } from "next/navigation";

interface Params {
    state: string;
}

export function generateStaticParams() {
    return statesData.map((s) => ({
        state: s.slug,
    }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
    const { state } = await params;
    const stateItem = statesData.find((s) => s.slug === state);
    if (!stateItem) return {};

    const title = `${stateItem.name} Mortgage Calculator | Free Estimator | CalQuanta`;
    const description = `Calculate your monthly mortgage payments in ${stateItem.name} including property tax (${stateItem.taxRate}%), home insurance, PMI, and amortization schedule.`;
    const keywords = `${stateItem.slug} mortgage calculator, mortgage calculator ${stateItem.name.toLowerCase()}, ${stateItem.abbreviation.toLowerCase()} mortgage calculator, property tax ${stateItem.name.toLowerCase()}, home loans ${stateItem.name.toLowerCase()}`;

    return {
        title,
        description,
        keywords,
        alternates: {
            canonical: `/tools/mortgage-calculator/${stateItem.slug}`,
        },
        openGraph: {
            title,
            description,
            type: "website",
            url: `https://www.calquanta.com/tools/mortgage-calculator/${stateItem.slug}`,
            siteName: "CalQuanta",
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
        },
    };
}

export default async function Page({ params }: { params: Promise<Params> }) {
    const { state } = await params;
    const stateItem = statesData.find((s) => s.slug === state);

    if (!stateItem) {
        notFound();
    }

    const toolItem = toolsData.find((t) => t.href.includes("/mortgage-calculator"));

    // Generate dynamic secure JSON-LD
    const baseJsonLd = generateSecureJsonLdSchema(toolItem);
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: `CalQuanta ${stateItem.name} Mortgage Calculator`,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
        },
        description: `A comprehensive mortgage calculator for ${stateItem.name} that estimates monthly payments including principal, interest, local property taxes (${stateItem.taxRate}%), and insurance.`,
        featureList: [
            "Monthly Payment Calculation",
            `State-specific Property Tax (${stateItem.taxRate}%)`,
            "Amortization Schedule",
            "Home Insurance and PMI Estimation",
        ],
        mainEntity: {
            "@type": "FAQPage",
            mainEntity: mortgageFaqs.map((faq) => ({
                "@type": "Question",
                name: faq.question.replace(/mortgage/gi, `${stateItem.name} mortgage`),
                acceptedAnswer: {
                    "@type": "Answer",
                    text: faq.answer.replace(/mortgage/gi, `${stateItem.name} mortgage`),
                },
            })),
        },
    };

    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            {baseJsonLd && (
                <script
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            ...baseJsonLd,
                            name: `${stateItem.name} Mortgage Calculator`,
                            url: `https://www.calquanta.com/tools/mortgage-calculator/${stateItem.slug}`,
                        }),
                    }}
                    type="application/ld+json"
                />
            )}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <div className="print:hidden">
                <Header />
            </div>
            <main className="flex-1">
                <MortgageCalculator initialStateSlug={stateItem.slug} />

                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/mortgage-calculator" />
                </div>
                <div className="print:hidden">
                    <MortgageCalculatorContent stateName={stateItem.name} />
                </div>
            </main>
            <div className="print:hidden">
                <div className="max-w-4xl mx-auto px-6 mb-8"><AdsterraResponsive /></div>
                <Footer />
            </div>
        </div>
    );
}
