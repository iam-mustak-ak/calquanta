import { SOCIAL_IMAGE } from "@/data/seo";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import {
    Barcode,
} from "@/components/content-icons";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Barcode Types Guide: Code 128, EAN-13 and More",
    description:
        "CODE128, EAN-13, UPC-A and CODE39 compared. Learn which barcode format to use for retail, warehouse logistics and asset tracking.",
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
        images: [SOCIAL_IMAGE],
        title: "The Ultimate Guide to Barcode Symbologies | CalQuanta",
        description:
            "A comprehensive guide comparing CODE128, EAN-13, UPC-A, and other barcode standards for retail and inventory management.",
        type: "article",
        url: "https://www.calquanta.com/blog/ultimate-guide-barcode-symbologies-retail-logistics",
    },
};

const TOC = [
    {
        id: "one-dimensional-1d-barcode-standards",
        label: "1. One-Dimensional (1D) Barcode Standards"
    },
    {
        id: "symbology-comparison-table",
        label: "Symbology Comparison Table"
    },
    {
        id: "barcode-vs-qr-code-which-is-best",
        label: "Barcode vs. QR Code: Which is Best?"
    },
    {
        id: "best-practices-for-barcode-printing",
        label: "Best Practices for Barcode Printing"
    }
];

export default function BarcodeSymbologyBlog() {

    return (
        <ArticleLayout slug="ultimate-guide-barcode-symbologies-retail-logistics" title="The Ultimate Guide to Barcode Symbologies" intro="Not all barcodes are created equal. Understand the structural differences between retail, shipping, and industrial formats to set up your tracking system correctly." toc={TOC}>

                    <div className="-lg space-y-8">
                        {/* Intro */}
                        <section className="space-y-4">
                            <p className="lead border-l-4 border-brand italic">
                                &quot;Choosing the wrong barcode format can lead to scanning failures, inventory lag, or compliance rejections at major retail hubs. Selecting the right standard is key.&quot;
                            </p>
                            <p>
                                Barcodes are the unsung heroes of global trade. From scanning groceries at checkout to tracking shipping containers across oceans, these vertical lines translate physical assets into digital datasets instantly. However, if you are setting up a product database or inventory system for your business, you will quickly realize there are dozens of different barcode standards, also known as <strong>symbologies</strong>.
                            </p>
                            <p>
                                Using our free online <Link href="/tools/barcode-generator" className="cq-text-link">Barcode Generator</Link>, you can instantly generate and customize barcode labels. Let&apos;s dive into the major symbologies, their rules, and how to choose the right one.
                            </p>
                        </section>

                        {/* Symbologies Breakdown */}
                        <section className="space-y-6">
                            <h2 id="one-dimensional-1d-barcode-standards">
1. One-Dimensional (1D) Barcode Standards
</h2>
                            <p>
                                1D barcodes represent data by varying the widths and spacings of parallel lines. They are read by traditional laser scanners or camera-based mobile apps.
                            </p>

                            <div className="space-y-6 mt-4">
                                <div className="cq-callout">
                                    <h3 className="flex items-center gap-2">
                                        <Barcode className="w-5 h-5 text-brand" /> CODE128 (The Alphanumeric Standard)
                                    </h3>
                                    <p className="mb-3">
                                        CODE128 is a highly dense barcode format that supports all 128 characters of the standard ASCII character set (letters, numbers, punctuation, and control symbols). It is the default choice for non-retail logistics, shipping labels, and internal asset tracking.
                                    </p>
                                    <ul>
                                        <li><strong>Character Support:</strong> Full ASCII (alphanumeric).</li>
                                        <li><strong>Length:</strong> Variable (highly compact for long strings).</li>
                                        <li><strong>Use Cases:</strong> FedEx/UPS shipping labels, inventory bin tags, warehouse management.</li>
                                    </ul>
                                </div>

                                <div className="cq-callout">
                                    <h3 className="flex items-center gap-2">
                                        <Barcode className="w-5 h-5 text-brand" /> EAN-13 & UPC-A (The Retail Standards)
                                    </h3>
                                    <p className="mb-3">
                                        These are the standard codes found on consumer products globally. <strong>UPC-A</strong> is the dominant standard in the United States and Canada, consisting of 12 numeric digits. <strong>EAN-13</strong> is the international equivalent, consisting of 13 numeric digits. EAN-13 is mandatory for retail sales outside North America.
                                    </p>
                                    <ul>
                                        <li><strong>Character Support:</strong> Numeric only (0-9).</li>
                                        <li><strong>Length:</strong> Fixed (UPC-A requires 11-12 digits; EAN-13 requires 12-13 digits. The final digit is a calculated checksum).</li>
                                        <li><strong>Use Cases:</strong> Retail point-of-sale (POS) systems, retail packaging.</li>
                                    </ul>
                                </div>

                                <div className="cq-callout">
                                    <h3 className="flex items-center gap-2">
                                        <Barcode className="w-5 h-5 text-brand" /> CODE39 (Industrial and Government)
                                    </h3>
                                    <p className="mb-3">
                                        An older, self-checking symbology that supports uppercase letters, digits, and a limited set of symbols (e.g. spaces, hyphens). It is wider than CODE128 but is still widely used in manufacturing, military contexts, and automotive industries.
                                    </p>
                                    <ul>
                                        <li><strong>Character Support:</strong> Uppercase letters, digits, and punctuation: <code>- . $ / + % [space]</code>.</li>
                                        <li><strong>Length:</strong> Variable.</li>
                                        <li><strong>Use Cases:</strong> Automotive parts tracking, Department of Defense logistics.</li>
                                    </ul>
                                </div>
                            </div>
                        </section>

                        {/* Symbology Comparison Table */}
                        <section className="space-y-4">
                            <h2 id="symbology-comparison-table">
Symbology Comparison Table
</h2>
                            <div className="overflow-x-auto border border-slate-205 rounded-cq-md">
                                <table className="w-full text-left text-sm border-collapse">
                                    <thead>
                                        <tr className="bg-cq-bg-subtle border-b border-cq-border">
                                            <th className="p-3 font-bold">Symbology</th>
                                            <th className="p-3 font-bold">Data Type</th>
                                            <th className="p-3 font-bold">Length</th>
                                            <th className="p-3 font-bold">Density</th>
                                            <th className="p-3 font-bold">Primary Field</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        <tr>
                                            <td className="p-3 font-bold">CODE128</td>
                                            <td className="p-3">Alphanumeric</td>
                                            <td className="p-3">Variable</td>
                                            <td className="p-3 font-bold text-green-700">Very High</td>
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
                                            <td className="p-3 text-red-700 font-bold">Low</td>
                                            <td className="p-3">Automotive & Military</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        {/* Selecting Barcode vs QR Code */}
                        <section className="space-y-4">
                            <h2 id="barcode-vs-qr-code-which-is-best">
Barcode vs. QR Code: Which is Best?
</h2>
                            <p>
                                Traditional barcodes are one-dimensional (1D) and hold a single string of data, such as an alphanumeric serial key or SKU. In contrast, <strong>QR Codes</strong> are two-dimensional (2D) matrix codes that can store thousands of characters, including full URL addresses, vCard contact information, and entire paragraphs.
                            </p>
                            <p>
                                If your goal is to direct customers to mobile web pages or display landing pages, a QR code is mandatory. You can use our <Link href="/tools/qr-code-generator" className="cq-text-link">QR Code Generator</Link> to design custom codes with logos. However, for scanning warehouse locations, item barcodes on labels, or product tags, a standard 1D barcode generated via our barcode utility is much faster for handheld laser scanners to parse.
                            </p>
                        </section>

                        {/* Best Practices for Scannability */}
                        <section className="space-y-4">
                            <h2 id="best-practices-for-barcode-printing">
Best Practices for Barcode Printing
</h2>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="p-5 border border-cq-border rounded-cq-md">
                                    <h3>Maintain the Quiet Zone</h3>
                                    <p>
                                        The quiet zone is the blank padding on the left and right sides of the barcode. Hardware scanners rely on this blank space to identify where the barcode begins. Never crop or overlay text too close to these boundaries.
                                    </p>
                                </div>
                                <div className="p-5 border border-cq-border rounded-cq-md">
                                    <h4>Contrast and Sizing</h4>
                                    <p>
                                        Scanners detect barcodes by measuring the contrast between the dark bars and light spaces. Always stick to dark colors (black, dark navy) on a pure white or cream background. Keep width settings above 2px for standard paper printing.
                                    </p>
                                </div>
                            </div>
                        </section>
                    </div>
        </ArticleLayout>
    );
}
