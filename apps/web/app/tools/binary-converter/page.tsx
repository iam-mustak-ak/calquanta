import { AdUnit } from "@/components/ads/AdUnit";
import { BinaryConverter } from "@/components/calculators/BinaryConverter";
import { BinaryConverterContent } from "@/components/calculators/BinaryConverterContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Binary & Base Converter | Text, Hex, Octal, Decimal",
    description:
        "Free Binary & Base Converter tool. Translate text to binary code, and convert numbers between Binary, Octal, Decimal, and Hexadecimal bases.",
    keywords: [
        "binary converter",
        "text to binary",
        "binary translator",
        "decimal to binary",
        "hex to binary",
        "octal converter",
        "base converter",
        "radix converter",
        "number system converter",
    ],
};

export default function Page() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
                <BinaryConverter />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <AdUnit slot="tools-generic" />
                    <RelatedTools currentPath="/tools/binary-converter" />
                </div>
                <BinaryConverterContent />
            </main>
            <Footer />
        </div>
    );
}
