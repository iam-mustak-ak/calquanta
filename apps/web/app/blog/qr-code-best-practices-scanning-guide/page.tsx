import { ArticleDetails } from "@/components/tools/ArticleDetails";
import { getArticleDates } from "@/data/seo";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import {
    CheckCircle,
    Compass,
    Contrast,
    Eye,
    HelpCircle,
    Maximize2,
    Printer,
} from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "QR Code Best Practices: How to Ensure Your QR Codes Scan Every Time",
    description:
        "Ensure 100% scanning success with this QR code layout, contrast, sizing, print, and density guide. Learn the 10:1 distance rule and troubleshooting tips.",
    keywords: [
        "qr code best practices",
        "why is my qr code not scanning",
        "qr code contrast ratio",
        "qr code size requirements",
        "qr code print quality",
        "calquanta qr code",
    ],
    alternates: {
        canonical: "/blog/qr-code-best-practices-scanning-guide",
    },
    openGraph: {
        title: "QR Code Best Practices & Sizing Guide | CalQuanta",
        description:
            "Stop printing broken QR codes. Learn the 10:1 distance rule, contrast requirements, and how to verify scan reliability before you print.",
        type: "article",
        url: "https://www.calquanta.com/blog/qr-code-best-practices-scanning-guide",
    },
};

export default function QrCodeBestPracticesBlog() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline:
            "QR Code Best Practices: How to Ensure Your QR Codes Scan Every Time",
        description:
            "A comprehensive technical guide for designers and businesses detailing QR code sizing formulas, contrast requirements, and print optimization.",
        author: {
            "@type": "Organization",
            name: "CalQuanta Team",
        },
        ...getArticleDates("qr-code-best-practices-scanning-guide"),
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": "https://www.calquanta.com/blog/qr-code-best-practices-scanning-guide",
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
                
                <article className="max-w-4xl mx-auto px-6 py-16 md:py-24">
                    {/* Hero */}
                    <header className="mb-12 text-center">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/10 text-brand text-sm font-bold mb-6 uppercase tracking-wider">
                            <Printer className="w-4 h-4" /> Best Practices
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white mb-8 leading-tight tracking-tighter text-balance">
                            Why Your QR Code Won&apos;t Scan: <span className="text-brand">Best Practices Guide</span>
                        </h1>
                        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed font-medium">
                            Don&apos;t waste ad spend on un-scannable barcodes. Learn the exact physics, dimensions, 
                            contrast levels, and print formats required to guarantee a 100% scan success rate.
                        </p>
                    </header>

                    <div className="prose prose-lg dark:prose-invert mx-auto max-w-none">
                        {/* Intro */}
                        <section className="space-y-6">
                            <p className="lead border-l-4 border-brand pl-6 italic">
                                &quot;In QR code deployments, a 99% scan rate is a failure. 
                                Sizing, contrast, and file formats determine whether your campaign succeeds or falls flat.&quot;
                            </p>
                            <p>
                                Few things are more frustrating in offline marketing than running a campaign only to find that 
                                customers cannot scan the printed QR code. Whether it is a dark menu in a restaurant, a billboard 
                                on a highway, or packaging on a supermarket shelf, scanning environments vary wildly.
                            </p>
                            <p>
                                To make sure your QR codes scan instantly on all devices, you must design them with these physical limits in mind.
                                Our free browser-based{" "}
                                <Link
                                    href="/tools/qr-code-generator"
                                    className="text-brand font-bold hover:underline"
                                >
                                    QR Code Generator
                                </Link>{" "}
                                handles the core encoding math, but you need to follow these guidelines for design and print.
                            </p>
                        </section>

                        {/* Section 1 — Sizing Formula */}
                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <Maximize2 className="text-brand w-8 h-8" />{" "}
                                1. The 10:1 Sizing Rule
                            </h2>
                            <p>
                                How large should your QR code be? Sizing is determined by the **scanning distance** — the physical distance 
                                between the camera lens and the printed code. 
                            </p>
                            <p>
                                The industry standard is the **10:1 ratio rule**:
                            </p>
                            <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 my-8 font-mono text-center">
                                <div className="text-sm opacity-50 mb-2 uppercase tracking-widest font-sans font-bold">
                                    QR Code Sizing Formula
                                </div>
                                <div className="text-2xl font-black text-brand">
                                    Minimum Size = Scanning Distance / 10
                                </div>
                                <div className="text-sm text-slate-500 mt-3 font-sans">
                                    E.g., if scanning from 10 feet away, the QR code must be at least 1 foot (12 inches) wide.
                                </div>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm border-collapse">
                                    <thead>
                                        <tr className="bg-slate-100 dark:bg-slate-800">
                                            <th className="text-left p-3 font-bold rounded-tl-xl">Use Case</th>
                                            <th className="text-center p-3 font-bold">Typical Scan Distance</th>
                                            <th className="text-center p-3 font-bold rounded-tr-xl">Minimum Printed Size</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {[
                                            { u: "Business Card", d: "6 - 12 inches (15-30 cm)", s: "1.0 x 1.0 inch (2.5 x 2.5 cm)" },
                                            { u: "Flyer or Magazine", d: "1 - 2 feet (30-60 cm)", s: "1.5 x 1.5 inches (3.8 x 3.8 cm)" },
                                            { u: "Restaurant Menu Table Tent", d: "1.5 feet (45 cm)", s: "1.25 x 1.25 inches (3.2 x 3.2 cm)" },
                                            { u: "Storefront Window Poster", d: "4 - 6 feet (1.2-1.8 m)", s: "6.0 x 6.0 inches (15 x 15 cm)" },
                                            { u: "Outdoor Billboard", d: "30 - 50 feet (9-15 m)", s: "4 - 5 feet (1.2-1.5 m)" },
                                        ].map((row, idx) => (
                                            <tr key={idx} className="border-b border-slate-100 dark:border-slate-800">
                                                <td className="p-3 font-semibold text-slate-700 dark:text-slate-300">{row.u}</td>
                                                <td className="p-3 text-center text-slate-600 dark:text-slate-400">{row.d}</td>
                                                <td className="p-3 text-center text-slate-600 dark:text-slate-400 font-mono">{row.s}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <p className="text-xs text-slate-500 italic mt-2">
                                Note: If you are embedding a logo or using high-density data, increase the size by 20% to compensate.
                            </p>
                        </section>

                        {/* Section 2 — Contrast */}
                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <Contrast className="text-brand w-8 h-8" /> 2. Contrast & Color Rules
                            </h2>
                            <p>
                                Mobile cameras read QR codes by measuring light levels reflected from different segments. 
                                If the camera sensor cannot clearly distinguish between a module (foreground) and the background, the scan fails.
                            </p>
                            <ul className="list-disc pl-6 space-y-3">
                                <li>
                                    <strong>Avoid Inverted Backgrounds:</strong> While smartphones can read white QR codes on dark backgrounds, physical reflections on paper, vinyl, or plastic often interfere. Standardize on dark foregrounds on light backgrounds.
                                </li>
                                <li>
                                    <strong>Maintain 4:1 Contrast Ratio:</strong> Foreground elements must have a strong contrast compared to the background. Avoid pastel-on-pastel combinations (like light grey on white).
                                </li>
                                <li>
                                    <strong>Watch out for gradient endings:</strong> If using a gradient, verify that the lightest portion of the gradient is still dark enough to contrast with the background.
                                </li>
                            </ul>
                            <p>
                                Read our full guide on brand customization in the{" "}
                                <Link href="/blog/ultimate-guide-qr-code-design-branding" className="text-brand font-bold hover:underline">
                                    QR Code Design & Branding Guide
                                </Link>{" "}
                                to learn how to pair colors safely.
                            </p>
                        </section>

                        {/* Section 3 — Data Density */}
                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <Compass className="text-brand w-8 h-8" /> 3. Data Density: Keep it Simple
                            </h2>
                            <p>
                                The amount of data encoded determines the size and density of the QR code grid. More characters mean more columns 
                                and rows, which results in smaller modules.
                            </p>
                            <p>
                                A code with high data density (such as a 200-character URL with parameters) is much harder to scan on older phones 
                                or in poor lighting than a simple 25-character URL. 
                            </p>
                            <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
                                <h4 className="font-bold text-lg mb-2">How to combat data density:</h4>
                                <ul className="list-disc pl-6 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                                    <li><strong>Use short URLs:</strong> Clean, short URLs make the QR code grid larger and easier to scan.</li>
                                    <li><strong>Redirect links:</strong> Utilize short redirection links rather than pasting long URLs with tracking parameters.</li>
                                    <li><strong>Clean vCards:</strong> If creating a business contact code, only include essential fields (name, phone, email, website) rather than full physical addresses or notes.</li>
                                </ul>
                            </div>
                            <p className="text-sm">
                                QR code grids are mathematical arrays, similar to binary logic. To understand how computers convert raw binary data into blocks, read our{" "}
                                <Link href="/blog/ultimate-binary-converter-guide" className="text-brand font-bold hover:underline">
                                    Ultimate Binary Conversion Guide
                                </Link>.
                            </p>
                        </section>

                        {/* Section 4 — Print Formats */}
                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <Eye className="text-brand w-8 h-8" /> 4. File Formats: SVG vs. PNG
                            </h2>
                            <p>
                                Before downloading your QR code, choose the format appropriate for your medium:
                            </p>
                            <div className="grid md:grid-cols-2 gap-6 my-6">
                                <div className="p-5 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900">
                                    <h4 className="font-bold text-brand mb-1">Vector format (SVG)</h4>
                                    <p className="text-xs uppercase tracking-widest text-slate-400 font-bold block mb-2">For Print Media</p>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">
                                        SVG codes are defined mathematically as geometric paths. They can scale infinitely — from a stamp to an outdoor billboard — without losing sharpness or pixelating. Always provide SVG files to your printing company.
                                    </p>
                                </div>
                                <div className="p-5 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900">
                                    <h4 className="font-bold text-brand mb-1">Raster format (PNG)</h4>
                                    <p className="text-xs uppercase tracking-widest text-slate-400 font-bold block mb-2">For Digital Media</p>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">
                                        PNG codes are made of fixed pixels. They are perfect for email signatures, websites, social media posts, and PowerPoint slides where the resolution is predetermined.
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* Section 5 — Troubleshooting FAQs */}
                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <HelpCircle className="text-brand w-8 h-8" /> 5. Quick Troubleshooting Checklist
                            </h2>
                            <div className="space-y-4">
                                {[
                                    {
                                        q: "Why does my QR code scan on my new iPhone but not on older Android devices?",
                                        a: "This is usually caused by low contrast or high data density. Newer phones have better lens resolution and smart post-processing filters. To support older models, increase contrast and use shorter URLs.",
                                    },
                                    {
                                        q: "Can I print on glossy paper?",
                                        a: "Glossy paper creates strong light reflections (glare) which can confuse camera sensors. Matte finishes are far more reliable for scanning, especially under bright indoor lights.",
                                    },
                                    {
                                        q: "Does my logo need to be transparent?",
                                        a: "No, a white or solid colored background shield behind the logo is recommended. Without it, the dark modules of the QR code might overlap with your logo, making it illegible to both users and scanners.",
                                    },
                                ].map((faq, idx) => (
                                    <div key={idx} className="p-5 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                                        <h4 className="font-bold text-slate-900 dark:text-white mb-2">{faq.q}</h4>
                                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-normal">{faq.a}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-8 p-6 bg-brand/5 border border-brand/20 rounded-2xl">
                                <h4 className="font-bold text-lg mb-2">Ready to Generate and Print?</h4>
                                <p className="text-slate-600 dark:text-slate-400 mb-4">
                                    Use our generator to customize, test, and export high-resolution SVG or PNG QR codes that scan correctly every time.
                                </p>
                                <Link
                                    href="/tools/qr-code-generator"
                                    className="inline-flex items-center justify-center bg-brand text-white font-bold px-6 py-3 rounded-xl hover:bg-brand/90 transition-colors"
                                >
                                    Generate Print-Ready QR Code
                                </Link>
                            </div>
                        </section>
                    </div>
                <ArticleDetails slug="qr-code-best-practices-scanning-guide" />
                    </article>
                
            </main>
            <Footer />
        </div>
    );
}
