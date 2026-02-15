import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { PopularTools } from "@/components/landing/PopularTools";
import { TrustStats } from "@/components/landing/TrustStats";

export default function Page() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark text-[#0d141b] selection:bg-brand/30 min-h-screen font-sans">
            <Header />
            <main>
                <HeroSection />
                <TrustStats />
                <PopularTools />
                <HowItWorks />
                <FinalCTA />
            </main>
            <Footer />
        </div>
    );
}
