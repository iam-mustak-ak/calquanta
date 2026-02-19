import { Geist, Geist_Mono, Manrope } from "next/font/google";

import { Providers } from "@/components/providers";
import "@workspace/ui/globals.css";

const fontSans = Geist({
    subsets: ["latin"],
    variable: "--font-sans",
});

const fontMono = Geist_Mono({
    subsets: ["latin"],
    variable: "--font-mono",
});

const fontManrope = Manrope({
    subsets: ["latin"],
    variable: "--font-manrope",
});

import { Metadata } from "next";

export const metadata: Metadata = {
    title: {
        default: "CalQuanta | Modern Financial Calculators for Smart Decisions",
        template: "%s | CalQuanta",
    },
    description:
        "Free, professional-grade financial calculators for mortgage, loans, investments, taxes, and retirement planning. Make smarter financial decisions with accurate, instant results.",
    keywords: [
        "Financial calculators",
        "Mortgage calculator",
        "Auto loan estimator",
        "Investment calculator",
        "Retirement planning",
        "401k calculator",
        "Compound interest calculator",
        "Amortization schedule",
        "Tax calculator",
        "Salary calculator",
        "Personal finance tools",
        "Free financial planning",
        "Debt payoff calculator",
    ],
    authors: [{ name: "CalQuanta Systems Inc." }],
    creator: "CalQuanta Systems Inc.",
    publisher: "CalQuanta Systems Inc.",
    formatDetection: {
        email: false,
        address: false,
        telephone: false,
    },
    metadataBase: new URL("https://calquanta.com"),
    alternates: {
        canonical: "/",
    },
    openGraph: {
        title: "CalQuanta - Financial Planning Made Simple",
        description:
            "Smart financial decisions start with precise tools. Access our suite of 40+ free calculators for accurate mortgage, loan, and investment planning.",
        url: "https://calquanta.com",
        siteName: "CalQuanta",
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "CalQuanta | Modern Financial Calculators",
        description:
            "Make smarter money moves with our free, professional-grade financial calculators.",
        creator: "@CalQuanta", // Placeholder handle
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    verification: {
        google: "google-site-verification-code", // Placeholder
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body
                className={`${fontManrope.variable} ${fontSans.variable} ${fontMono.variable} font-(family-name:--font-manrope) antialiased `}
            >
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
