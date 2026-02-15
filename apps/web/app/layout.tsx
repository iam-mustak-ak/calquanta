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

export const metadata = {
    title: "CalQuanta | Modern Financial Calculators",
    description: "Smart Financial Decisions Start with Precise Tools",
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
