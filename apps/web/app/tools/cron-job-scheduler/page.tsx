import { AdUnit } from "@/components/ads/AdUnit";
import { CronJobScheduler } from "@/components/calculators/CronJobScheduler";
import { CronJobSchedulerContent } from "@/components/calculators/CronJobSchedulerContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Cron Job Scheduler | Visual Cron Expression Builder & Validator",
    description:
        "Free online cron job scheduler. Build, validate, and understand cron expressions with a visual builder, human-readable descriptions, and next-run time preview. Supports Linux crontab, GitHub Actions, AWS EventBridge, and more.",
    keywords: [
        "cron job scheduler",
        "cron expression builder",
        "cron expression validator",
        "crontab generator",
        "online cron builder",
        "cron expression parser",
        "cron next run calculator",
        "github actions cron",
        "aws eventbridge scheduler",
    ],
};

export default function CronJobSchedulerPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Cron Job Scheduler",
        description:
            "Visual cron expression builder with validation, human-readable descriptions, and next-run preview.",
        url: "https://calquanta.com/tools/cron-job-scheduler",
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
                <CronJobScheduler />

                <div className="max-w-4xl mx-auto px-6 mt-12 print:hidden">
                    <AdUnit slot="tools-generic" />
                </div>

                <RelatedTools currentPath="/tools/cron-job-scheduler" />

                <CronJobSchedulerContent />
            </main>
            <Footer />
        </div>
    );
}
