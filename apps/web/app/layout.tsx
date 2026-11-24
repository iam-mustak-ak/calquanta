import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import { Geist, Geist_Mono, Inter, Manrope } from "next/font/google";

import { Providers } from "@/components/providers";
import "@workspace/ui/globals.css";
import "./content.css";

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

// Design-system typeface (packages/ui/src/styles/tokens.css → --cq-font-sans).
// Not preloaded: the file downloads only on pages that render `font-cq-sans`,
// so pages that have not adopted the design system pay nothing for it.
const fontInter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
    preload: false,
});

import { Metadata } from "next";

export const metadata: Metadata = {
    title: {
        default: "CalQuanta | Universal Calculator & Modern Financial Tools",
        template: "%s | CalQuanta",
    },
    description:
        "Free, professional-grade calculators for finance, health, fitness, date & time, and daily utilities. Make smarter decisions with accurate, instant results.",
    keywords: [
        "Financial calculators",
        "Mortgage calculator",
        "Loan estimator",
        "Investment calculator",
        "Retirement planning",
        "BMI calculator",
        "Calorie calculator",
        "Date duration calculator",
        "Bandwidth calculator",
        "Binary converter",
        "Universal tools",
        "Free online calculators",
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
    metadataBase: new URL("https://www.calquanta.com"),
    icons: { icon: "/favicon.ico" },
    alternates: {
        canonical: "./",
    },
    openGraph: {
        title: "CalQuanta - Calculations Made Simple",
        description:
            "Smart decisions start with precise tools. Access our suite of free calculators for finance, health, and daily needs.",
        url: "https://www.calquanta.com",
        siteName: "CalQuanta",
        locale: "en_US",
        type: "website",
        images: [
            {
                url: "https://www.calquanta.com/og-image.png",
                width: 1200,
                height: 630,
                alt: "CalQuanta - Universal Calculator & Modern Financial Tools",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "CalQuanta | Universal Calculators",
        description:
            "Make smarter moves with our free, professional-grade calculators for finance, health, and beyond.",
        creator: "@CalQuanta",
        images: ["https://www.calquanta.com/og-image.png"],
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
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebSite",
                "@id": "https://www.calquanta.com/#website",
                url: "https://www.calquanta.com",
                name: "CalQuanta",
                description:
                    "Free, professional-grade calculators for finance, health, fitness, date & time, and daily utilities.",
            },
            {
                "@type": "Organization",
                "@id": "https://www.calquanta.com/#organization",
                name: "CalQuanta Systems Inc.",
                url: "https://www.calquanta.com",
                logo: "https://www.calquanta.com/favicon.ico",
            },
        ],
    };

    return (
        <html lang="en" className="light" style={{ colorScheme: "light" }}>
            <head>
                <link rel="describedby" href="/llms.txt" type="text/plain" />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            </head>
            <body
                className={`${fontManrope.variable} ${fontSans.variable} ${fontMono.variable} ${fontInter.variable} font-(family-name:--font-manrope) antialiased `}
            >
                <Providers>{children}</Providers>
            </body>
            {process.env.NEXT_PUBLIC_GTM_ID && (
                <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM_ID} />
            )}
            {process.env.NEXT_PUBLIC_GA_ID && (
                <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
            )}
        </html>
    );
}
