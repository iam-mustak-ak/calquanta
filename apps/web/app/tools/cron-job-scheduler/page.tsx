import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { CronJobScheduler } from "@/components/calculators/CronJobScheduler";
import { CronJobSchedulerContent } from "@/components/calculators/CronJobSchedulerContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateSecureJsonLdSchema } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/cron-job-scheduler"));
export const metadata = getBaseSeoTags(toolItem);

export default function CronJobSchedulerPage() {
    const jsonLd = {
        ...generateSecureJsonLdSchema(toolItem),
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Cron Job Scheduler",
        description:
            "Visual cron expression builder with validation, human-readable descriptions, and next-run preview.",
        url: "https://www.calquanta.com/tools/cron-job-scheduler",
        applicationCategory: "DeveloperApplication",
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
                <ToolBreadcrumbs path="/tools/cron-job-scheduler" title={toolItem?.title ?? "Calculator"} />
                <CronJobScheduler />

                <RelatedTools currentPath="/tools/cron-job-scheduler" />

                <CronJobSchedulerContent />
            </main>

            <Footer />
        </div>
    );
}
