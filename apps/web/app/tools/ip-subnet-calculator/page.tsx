import { IpSubnetCalculator } from "@/components/calculators/IpSubnetCalculator";
import { IpSubnetCalculatorContent } from "@/components/calculators/IpSubnetCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "IP Subnet Calculator | IPv4 & IPv6 CIDR, Network",
    description:
        "Free IP Subnet Calculator. Calculate network address, broadcast address, IP range, and subnet mask from an IPv4 or IPv6 address and CIDR block.",
    keywords: [
        "ip subnet calculator",
        "cidr calculator",
        "subnet mask",
        "ip range calculator",
        "network address",
        "broadcast address",
        "ipv4 calculator",
        "ipv6 calculator",
        "ipv6 subnetting",
    ],
};

export default function IpSubnetCalculatorPage() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
                <IpSubnetCalculator />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <RelatedTools currentPath="/tools/ip-subnet-calculator" />
                </div>

                <IpSubnetCalculatorContent />
            </main>
            <Footer />
        </div>
    );
}
