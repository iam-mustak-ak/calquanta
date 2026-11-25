import { CalculationMethod } from "@/components/tools/CalculationMethod";
import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { CronJobScheduler } from "@/components/calculators/CronJobScheduler";
import { CronJobSchedulerContent } from "@/components/calculators/CronJobSchedulerContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateToolPageJsonLd } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/cron-job-scheduler"));
export const metadata = getBaseSeoTags(toolItem);

export default function CronJobSchedulerPage() {
    const jsonLd = generateToolPageJsonLd(toolItem);

    return (
        <div className="cq-page">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />
            <main className="flex-1">
                <ToolBreadcrumbs path="/tools/cron-job-scheduler" title={toolItem?.title ?? "Calculator"} />
                <CronJobScheduler />
                <CalculationMethod path="/tools/cron-job-scheduler" />

                <RelatedTools currentPath="/tools/cron-job-scheduler" />

                <CronJobSchedulerContent />
            </main>

            <Footer />
        </div>
    );
}
