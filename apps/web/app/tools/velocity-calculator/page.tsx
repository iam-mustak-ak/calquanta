import { VelocityCalculator } from "@/components/calculators/VelocityCalculator";
import { VelocityCalculatorContent } from "@/components/calculators/VelocityCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Kinematic Velocity Calculator | Solve Motion Physics",
    description:
        "Free Kinematics Calculator: Solve for initial velocity, final velocity, acceleration, time, and displacement instantly using standard physics equations.",
    keywords: [
        "velocity calculator",
        "kinematics calculator",
        "final velocity",
        "initial velocity",
        "acceleration calculator",
        "physics calculator",
        "displacement solver",
        "motion calculator",
    ],
    alternates: {
        canonical: "/tools/velocity-calculator",
    },
    openGraph: {
        title: "Velocity & Kinematics Calculator",
        description:
            "Enter any 3 known variables (velocity, acceleration, time, displacement) to instantly solve physics problems and see the equations.",
        type: "website",
        url: "https://calquanta.com/tools/velocity-calculator",
    },
};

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
            <Footer />
        </div>
    );
}
