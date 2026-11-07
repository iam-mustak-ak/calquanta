import { MortgageCalculator } from "@/components/calculators/MortgageCalculator";
import { MortgageCalculatorContent } from "@/components/calculators/MortgageCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { StateMortgageExample } from "@/components/calculators/StateMortgageExample";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { generateSecureJsonLdSchema } from "@/data/seo";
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

    const title = `${stateItem.name} Mortgage Calculator with Taxes & Insurance`;
    const description = `Calculate your monthly mortgage payments in ${stateItem.name} with editable property tax and insurance assumptions, PMI, and an amortization schedule.`;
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

    const jsonLd = {
        ...generateSecureJsonLdSchema(toolItem),
        "@id": `https://www.calquanta.com/tools/mortgage-calculator/${stateItem.slug}#calculator`,
        name: `${stateItem.name} Mortgage Calculator`,
        url: `https://www.calquanta.com/tools/mortgage-calculator/${stateItem.slug}`,
        description: `Estimate a mortgage in ${stateItem.name} with editable tax and insurance assumptions.`,
    };

    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <div className="print:hidden">
                <Header />
            </div>
            <main className="flex-1">
                <ToolBreadcrumbs path={`/tools/mortgage-calculator/${stateItem.slug}`} title="Mortgage Calculator" stateName={stateItem.name} />
                <MortgageCalculator initialStateSlug={stateItem.slug} />
                <StateMortgageExample state={stateItem} />

                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/mortgage-calculator" />
                </div>
                <div className="print:hidden">
                    <MortgageCalculatorContent stateName={stateItem.name} />
                </div>
            </main>
            <div className="print:hidden">
                
                <Footer />
            </div>
        </div>
    );
}
