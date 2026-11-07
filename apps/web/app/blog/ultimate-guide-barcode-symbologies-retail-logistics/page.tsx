import { ArticleDetails } from "@/components/tools/ArticleDetails";
import { getArticleDates } from "@/data/seo";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import {
    BookOpen,
    CheckCircle,
    Info,
    Layout,
    Sliders,
    Barcode,
    ListFilter,
} from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "The Ultimate Guide to Barcode Symbologies: CODE128, EAN-13, and Beyond",
    description:
        "Master the difference between major barcode formats like CODE128, EAN-13, UPC-A, and CODE39. Learn when to use each symbology for retail, warehouse logistics, and tracking.",
    keywords: [
        "barcode symbologies guide",
        "difference between code128 and ean13",
        "retail barcodes upca",
        "generate barcode labels online",
        "calquanta barcode generator",
    ],
    alternates: {
        canonical: "/blog/ultimate-guide-barcode-symbologies-retail-logistics",
    },
    openGraph: {
        title: "The Ultimate Guide to Barcode Symbologies | CalQuanta",
        description:
            "A comprehensive guide comparing CODE128, EAN-13, UPC-A, and other barcode standards for retail and inventory management.",
        type: "article",
        url: "https://www.calquanta.com/blog/ultimate-guide-barcode-symbologies-retail-logistics",
    },
};

export default function BarcodeSymbologyBlog() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline:
            "The Ultimate Guide to Barcode Symbologies: CODE128, EAN-13, and Beyond",
        description:
            "An in-depth guide detailing barcode symbologies, validation structures, and industry standards, built to help businesses choose the correct encoding for their inventory.",
        author: {
            "@type": "Organization",
            name: "CalQuanta Team",
        },
        ...getArticleDates("ultimate-guide-barcode-symbologies-retail-logistics"),
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": "https://www.calquanta.com/blog/ultimate-guide-barcode-symbologies-retail-logistics",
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
                            <BookOpen className="w-4 h-4" /> Logistics & Standards
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white mb-8 leading-tight tracking-tighter text-balance">
                            The Ultimate Guide to <span className="text-brand">Barcode Symbologies</span>
                        </h1>
                        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed font-medium">
                            Not all barcodes are created equal. Understand the structural differences between retail, shipping, and industrial formats to set up your tracking system correctly.
                        </p>
                    </header>

                    <div className="prose prose-lg dark:prose-invert mx-auto max-w-none space-y-8">
                        {/* Intro */}
                        <section className="space-y-4">
                            <p className="lead border-l-4 border-brand pl-6 italic">
                                &quot;Choosing the wrong barcode format can lead to scanning failures, inventory lag, or compliance rejections at major retail hubs. Selecting the right standard is key.&quot;
                            </p>
                            <p>
                                Barcodes are the unsung heroes of global trade. From scanning groceries at checkout to tracking shipping containers across oceans, these vertical lines translate physical assets into digital datasets instantly. However, if you are setting up a product database or inventory system for your business, you will quickly realize there are dozens of different barcode standards, also known as **symbologies**.
                            </p>
                            <p>
                                Using our free online <Link href="/tools/barcode-generator" className="text-brand font-bold hover:underline">Barcode Generator</Link>, you can instantly generate and customize barcode labels. Let&apos;s dive into the major symbologies, their rules, and how to choose the right one.
                            </p>
                        </section>

                        {/* Symbologies Breakdown */}
                        <section className="space-y-6">
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <ListFilter className="w-6 h-6 text-brand" />
                                1. One-Dimensional (1D) Barcode Standards
                            </h2>
                            <p>
                                1D barcodes represent data by varying the widths and spacings of parallel lines. They are read by traditional laser scanners or camera-based mobile apps.
                            </p>

                            <div className="space-y-6 mt-4">
                                <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-2">
                                        <Barcode className="w-5 h-5 text-brand" /> CODE128 (The Alphanumeric Standard)
                                    </h3>
                                    <p className="text-sm mb-3">
                                        CODE128 is a highly dense barcode format that supports all 128 characters of the standard ASCII character set (letters, numbers, punctuation, and control symbols). It is the default choice for non-retail logistics, shipping labels, and internal asset tracking.
                                    </p>
                                    <ul className="list-disc pl-6 text-sm space-y-1">
                                        <li><strong>Character Support:</strong> Full ASCII (alphanumeric).</li>
                                        <li><strong>Length:</strong> Variable (highly compact for long strings).</li>
                                        <li><strong>Use Cases:</strong> FedEx/UPS shipping labels, inventory bin tags, warehouse management.</li>
                                    </ul>
                                </div>

                                <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-2">
                                        <Barcode className="w-5 h-5 text-brand" /> EAN-13 & UPC-A (The Retail Standards)
                                    </h3>
                                    <p className="text-sm mb-3">
                                        These are the standard codes found on consumer products globally. **UPC-A** is the dominant standard in the United States and Canada, consisting of 12 numeric digits. **EAN-13** is the international equivalent, consisting of 13 numeric digits. EAN-13 is mandatory for retail sales outside North America.
                                    </p>
                                    <ul className="list-disc pl-6 text-sm space-y-1">
                                        <li><strong>Character Support:</strong> Numeric only (0-9).</li>
                                        <li><strong>Length:</strong> Fixed (UPC-A requires 11-12 digits; EAN-13 requires 12-13 digits. The final digit is a calculated checksum).</li>
                                        <li><strong>Use Cases:</strong> Retail point-of-sale (POS) systems, retail packaging.</li>
                                    </ul>
                                </div>

                                <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-2">
                                        <Barcode className="w-5 h-5 text-brand" /> CODE39 (Industrial and Government)
                                    </h3>
                                    <p className="text-sm mb-3">
                                        An older, self-checking symbology that supports uppercase letters, digits, and a limited set of symbols (e.g. spaces, hyphens). It is wider than CODE128 but is still widely used in manufacturing, military contexts, and automotive industries.
                                    </p>
                                    <ul className="list-disc pl-6 text-sm space-y-1">
                                        <li><strong>Character Support:</strong> Uppercase letters, digits, and punctuation: <code>- . $ / + % [space]</code>.</li>
                                        <li><strong>Length:</strong> Variable.</li>
                                        <li><strong>Use Cases:</strong> Automotive parts tracking, Department of Defense logistics.</li>
                                    </ul>
                                </div>
                            </div>
                        </section>

                        {/* Symbology Comparison Table */}
                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                                Symbology Comparison Table
                            </h2>
                            <div className="overflow-x-auto border border-slate-205 dark:border-slate-800 rounded-xl">
                                <table className="w-full text-left text-sm border-collapse">
                                    <thead>
                                        <tr className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-850">
                                            <th className="p-3 font-bold">Symbology</th>
                                            <th className="p-3 font-bold">Data Type</th>
                                            <th className="p-3 font-bold">Length</th>
                                            <th className="p-3 font-bold">Density</th>
                                            <th className="p-3 font-bold">Primary Field</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 dark:divide-slate-850">
                                        <tr>
                                            <td className="p-3 font-bold">CODE128</td>
                                            <td className="p-3">Alphanumeric</td>
                                            <td className="p-3">Variable</td>
                                            <td className="p-3 font-bold text-green-600">Very High</td>
                                            <td className="p-3">Logistics & Shipping</td>
                                        </tr>
                                        <tr>
                                            <td className="p-3 font-bold">EAN-13</td>
                                            <td className="p-3">Numeric</td>
                                            <td className="p-3">Fixed (13 digits)</td>
                                            <td className="p-3">High</td>
                                            <td className="p-3">Global Retail POS</td>
                                        </tr>
                                        <tr>
                                            <td className="p-3 font-bold">UPC-A</td>
                                            <td className="p-3">Numeric</td>
                                            <td className="p-3">Fixed (12 digits)</td>
                                            <td className="p-3">High</td>
                                            <td className="p-3">North American Retail POS</td>
                                        </tr>
                                        <tr>
                                            <td className="p-3 font-bold">CODE39</td>
                                            <td className="p-3">Uppercase + Sym</td>
                                            <td className="p-3">Variable</td>
                                            <td className="p-3 text-red-500 font-bold">Low</td>
                                            <td className="p-3">Automotive & Military</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        {/* Selecting Barcode vs QR Code */}
                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                                Barcode vs. QR Code: Which is Best?
                            </h2>
                            <p>
                                Traditional barcodes are one-dimensional (1D) and hold a single string of data, such as an alphanumeric serial key or SKU. In contrast, <strong>QR Codes</strong> are two-dimensional (2D) matrix codes that can store thousands of characters, including full URL addresses, vCard contact information, and entire paragraphs.
                            </p>
                            <p>
                                If your goal is to direct customers to mobile web pages or display landing pages, a QR code is mandatory. You can use our <Link href="/tools/qr-code-generator" className="text-brand font-bold hover:underline">QR Code Generator</Link> to design custom codes with logos. However, for scanning warehouse locations, item barcodes on labels, or product tags, a standard 1D barcode generated via our barcode utility is much faster for handheld laser scanners to parse.
                            </p>
                        </section>

                        {/* Best Practices for Scannability */}
                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <CheckCircle className="w-6 h-6 text-brand" /> Best Practices for Barcode Printing
                            </h2>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="p-5 border border-slate-100 dark:border-slate-800 rounded-xl">
                                    <h4 className="font-bold mb-2">Maintain the Quiet Zone</h4>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">
                                        The quiet zone is the blank padding on the left and right sides of the barcode. Hardware scanners rely on this blank space to identify where the barcode begins. Never crop or overlay text too close to these boundaries.
                                    </p>
                                </div>
                                <div className="p-5 border border-slate-100 dark:border-slate-800 rounded-xl">
                                    <h4 className="font-bold mb-2">Contrast and Sizing</h4>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">
                                        Scanners detect barcodes by measuring the contrast between the dark bars and light spaces. Always stick to dark colors (black, dark navy) on a pure white or cream background. Keep width settings above 2px for standard paper printing.
                                    </p>
                                </div>
                            </div>
                        </section>
                    </div>
                <ArticleDetails slug="ultimate-guide-barcode-symbologies-retail-logistics" />
                    </article>
                
            </main>
            <Footer />
        </div>
    );
}
