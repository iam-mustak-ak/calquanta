import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@workspace/ui/components/accordion";

export function QrCodeGeneratorContent() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
            <section className="space-y-6">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                    Modern QR Code Generator — High-Quality & Customizable
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        A QR code (Quick Response code) is a two-dimensional barcode readable by smartphones, tablets,
                        and dedicated scanners. Our QR Code Generator lets you create gorgeous, modern, and stylized
                        QR codes in seconds. Everything is processed directly in your browser.
                    </p>
                    <p>
                        Unlike traditional black-and-white square QR codes, you can customize almost every design element
                        to match your brand identity: choose module body styles (square, organic rounded, or high-tech dots),
                        corners (eyes), colors, gradients, and even upload and embed your custom logo right in the center.
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Design & Customization Options
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        Creating a branded, beautiful QR code helps increase user trust and scan rates. Studies show
                        that custom QR codes with recognizable logos and brand colors can boost engagement compared to default codes.
                    </p>
                    <div className="grid md:grid-cols-3 gap-6 mt-6">
                        {[
                            {
                                title: "Module Styles",
                                focus: "Body Layout",
                                color: "border-indigo-200 bg-indigo-50 dark:bg-indigo-900/10 dark:border-indigo-800",
                                labelColor: "text-indigo-600 dark:text-indigo-400",
                                desc: "Choose between Classic Square, Smooth Rounded blocks, or circular Dots for an organic or technological feel.",
                            },
                            {
                                title: "Eye Shapes",
                                focus: "Corner Finders",
                                color: "border-brand/20 bg-brand/5 dark:bg-brand/10",
                                labelColor: "text-brand",
                                desc: "Style the three corner detection markers. Match your theme with square, rounded square, or circular rings.",
                            },
                            {
                                title: "Branded Logos",
                                focus: "Center Branding",
                                color: "border-green-200 bg-green-50 dark:bg-green-900/10 dark:border-green-800",
                                labelColor: "text-green-600 dark:text-green-400",
                                desc: "Embed your company or project logo. A solid background shield is drawn behind it to preserve scan readability.",
                            },
                        ].map((s) => (
                            <div key={s.title} className={`p-5 rounded-xl border ${s.color}`}>
                                <p className={`font-black text-lg mb-1 ${s.labelColor}`}>{s.title}</p>
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-3">
                                    {s.focus}
                                </span>
                                <p className="text-sm text-slate-600 dark:text-slate-400 leading-normal">{s.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Understanding Error Correction Levels
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        QR codes include built-in Reed-Solomon error correction. This mathematical safety net allows the
                        scanner to fully reconstruct the data even if part of the QR code is dirty, torn, or covered by a logo.
                    </p>
                    <p>
                        We offer four error correction levels:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li><strong>Level L (Low):</strong> Reconstructs up to 7% of missing/damaged data. Best for clean, simple QR codes.</li>
                        <li><strong>Level M (Medium):</strong> Reconstructs up to 15% of data. Standard default for general use.</li>
                        <li><strong>Level Q (Quartile):</strong> Reconstructs up to 25% of data. Good for moderately noisy print environments.</li>
                        <li><strong>Level H (High):</strong> Reconstructs up to 30% of data. <strong>Mandatory when adding custom logos</strong> in the center to prevent readability issues.</li>
                    </ul>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Frequently Asked Questions
                </h2>
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger>Is my logo or content uploaded to any server?</AccordionTrigger>
                        <AccordionContent>
                            No. Your privacy is fully protected. The QR code generation, styling, canvas drawing, logo masking, and file downloads are done entirely client-side using JavaScript in your web browser. No data is ever sent to CalQuanta servers.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>Which file format should I download?</AccordionTrigger>
                        <AccordionContent>
                            It depends on your use case:
                            <ul className="list-disc pl-6 mt-2 space-y-1">
                                <li><strong>PNG:</strong> Great for digital use, websites, social media, and quick documents.</li>
                                <li><strong>SVG:</strong> Best for high-quality printing, graphic designers, packaging, and banners since vector paths scale infinitely without pixelation.</li>
                                <li><strong>PDF:</strong> Perfect for standard document printing and distribution.</li>
                            </ul>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger>Why is my QR code not scanning?</AccordionTrigger>
                        <AccordionContent>
                            If your QR code fails to scan, verify:
                            <ul className="list-disc pl-6 mt-2 space-y-1">
                                <li><strong>Contrast:</strong> Make sure there is enough contrast between the foreground color and the background. Avoid dark backgrounds with dark foreground modules.</li>
                                <li><strong>Logo Size:</strong> If the logo is too large (over 30%), it might exceed the error correction capacity. Try reducing the logo size or changing the background shield shape.</li>
                                <li><strong>Content Length:</strong> Very long URLs or paragraphs make the QR code details extremely dense, requiring higher camera resolution to scan. Use a URL shortener if necessary.</li>
                            </ul>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                        <AccordionTrigger>Can I edit the QR code content after printing?</AccordionTrigger>
                        <AccordionContent>
                            No, these are <strong>static</strong> QR codes. The encoded text is mathematically written directly into the grid modules. Once printed, the content cannot be modified. If you need editable QR codes, you would need a dynamic QR service which links to a redirect server.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>
        </div>
    );
}
