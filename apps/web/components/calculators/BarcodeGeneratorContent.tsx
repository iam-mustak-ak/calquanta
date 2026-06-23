import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@workspace/ui/components/accordion";

export function BarcodeGeneratorContent() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
            <section className="space-y-6">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                    Professional Barcode Generator — Free & Customizable
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        Barcodes are crucial for modern product tracking, retail point-of-sale systems, and warehouse inventory management. Our Barcode Generator is a robust, all-in-one label designer that runs entirely in your web browser. You can generate barcodes for standard retail products, custom assets, or serial shipping codes.
                    </p>
                    <p>
                        This tool supports a wide range of standard barcode symbologies, allows you to customize the barcode visual style (dimensions, colors, text alignment, and fonts), and offers a **Product Inventory Mode** to create comprehensive labels with names, categories, prices, and even custom metadata fields.
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Supported Barcode Formats (Symbologies)
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        Different industries and use cases require specific barcode formats. Here is an overview of the standards supported by our generator:
                    </p>
                    <div className="grid md:grid-cols-2 gap-6 mt-6">
                        {[
                            {
                                title: "CODE128 (Default)",
                                label: "General Purpose",
                                color: "border-indigo-200 bg-indigo-50 dark:bg-indigo-900/10 dark:border-indigo-800",
                                labelColor: "text-indigo-600 dark:text-indigo-400",
                                desc: "Highly dense, alphanumeric barcode symbology. Ideal for shipping labels, asset tracking, inventory, and logistics.",
                            },
                            {
                                title: "EAN-13 & EAN-8",
                                label: "International Retail",
                                color: "border-green-200 bg-green-50 dark:bg-green-900/10 dark:border-green-800",
                                labelColor: "text-green-600 dark:text-green-400",
                                desc: "Used globally (especially outside North America) for marking consumer products at retail points-of-sale. Requires numeric digits.",
                            },
                            {
                                title: "UPC-A & UPC-E",
                                label: "North American Retail",
                                color: "border-brand/20 bg-brand/5 dark:bg-brand/10",
                                labelColor: "text-brand",
                                desc: "The standard barcode format for retail items in North America. UPC-A encodes 12 digits; UPC-E is a compact 6-digit version.",
                            },
                            {
                                title: "CODE39 & ITF-14",
                                label: "Industrial & Logistics",
                                color: "border-amber-200 bg-amber-50 dark:bg-amber-900/10 dark:border-amber-800",
                                labelColor: "text-amber-600 dark:text-amber-400",
                                desc: "CODE39 supports numbers, letters, and symbols. ITF-14 is a numeric-only format widely used on outer packaging and corrugated cartons.",
                            },
                        ].map((s) => (
                            <div key={s.title} className={`p-5 rounded-xl border ${s.color}`}>
                                <p className={`font-black text-lg mb-1 ${s.labelColor}`}>{s.title}</p>
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-3">
                                    {s.label}
                                </span>
                                <p className="text-sm text-slate-600 dark:text-slate-400 leading-normal">{s.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Designing & Printing Barcode Labels
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        To ensure your printed barcodes can be easily scanned by mobile devices and hardware laser scanners, keep these best practices in mind:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li><strong>High Contrast:</strong> Always maintain a high contrast ratio between the bars (foreground) and the space (background). Black bars on a white background is the gold standard. Avoid pastel colors for barcode lines.</li>
                        <li><strong>Quiet Zone:</strong> Barcodes require clear margins (quiet zones) on the left and right sides. Scanners rely on this blank space to recognize the beginning and end of the code. Do not clip the margins.</li>
                        <li><strong>Print Resolution:</strong> Print barcodes using a laser printer or thermal label printer at 300 DPI or higher. Inkjet printers can sometimes bleed, making the bars fuzzy and unscannable.</li>
                        <li><strong>Scale & Dimensions:</strong> Do not make the width multiplier too thin (less than 1.5px per bar) if printing on standard paper, as it may cause individual bars to blur together.</li>
                    </ul>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Frequently Asked Questions
                </h2>
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger>Are my business products or barcodes stored on a server?</AccordionTrigger>
                        <AccordionContent>
                            No. Your privacy and business data are completely secure. All barcode rendering, customization, and local inventory saving happen locally inside your web browser. No product names, prices, or SKU data are ever uploaded to CalQuanta servers.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>What format should I download for printing?</AccordionTrigger>
                        <AccordionContent>
                            We support PNG, SVG, and PDF exports:
                            <ul className="list-disc pl-6 mt-2 space-y-1">
                                <li><strong>SVG:</strong> Vector format. Highly recommended for graphic design or professional printing since it scales infinitely without losing sharpness.</li>
                                <li><strong>PNG:</strong> Standard high-resolution raster image, suitable for embedding in documents or uploading to e-commerce platforms.</li>
                                <li><strong>PDF:</strong> Optimized document layout. You can print directly from the browser to standard paper sheets or thermal label printers.</li>
                            </ul>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger>How do custom fields work?</AccordionTrigger>
                        <AccordionContent>
                            Custom fields allow you to extend the standard product template. You can add fields like &quot;Expiry Date&quot;, &quot;Bin Location&quot;, or &quot;Supplier Code&quot; in the Custom Fields tab. Once created, these fields are registered and will be available for every barcode label you design. They are saved in your browser&apos;s local storage so they remain available whenever you return.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                        <AccordionTrigger>Why is my barcode showing an error or invalid format?</AccordionTrigger>
                        <AccordionContent>
                            Each barcode symbology has strict validation rules. For example, EAN-13 expects exactly 12 or 13 digits, UPC-A expects 11 or 12 digits, and ITF-14 expects an even number of digits. If you input letters or invalid lengths, the generator will show a warning. Switch the format to **CODE128** if you need to encode arbitrary alphanumeric text (both letters and numbers).
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>
        </div>
    );
}
