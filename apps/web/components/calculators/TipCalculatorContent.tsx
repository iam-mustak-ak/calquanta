import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@workspace/ui/components/accordion";

export function TipCalculatorContent() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
            <section className="space-y-6">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                    Tip Calculator — Split the Bill with Ease
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        A tip calculator removes the mental arithmetic from dining out, rideshare rides, spa
                        treatments, and any other service where gratuity is expected. Simply enter the
                        pre-tax bill amount, choose a tip percentage, and specify how many people are
                        splitting the check. The calculator instantly outputs the tip amount, the total bill,
                        and a per-person breakdown.
                    </p>
                    <p>
                        Our tip calculator uses real-time calculations, meaning your totals update as you
                        change any input — no need to press a &quot;Calculate&quot; button. It also includes a
                        quick-select row of the most common tip percentages (10%, 15%, 18%, 20%, 25%) and a
                        custom input field for any value in between.
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    How Much Should You Tip?
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        Tipping norms vary by country, industry, and type of service. In the United States,
                        the following guidelines are widely accepted:
                    </p>
                    <div className="grid md:grid-cols-2 gap-6 mt-6">
                        {[
                            { service: "Restaurant (Sit-Down)", range: "18% – 22%", note: "Based on pre-tax total" },
                            { service: "Food Delivery", range: "15% – 20%", note: "Minimum $3–$5 for small orders" },
                            { service: "Taxi / Rideshare", range: "15% – 20%", note: "Up to 25% for exceptional service" },
                            { service: "Hotel Housekeeping", range: "$2–$5 per night", note: "Daily, not just at checkout" },
                            { service: "Hair / Salon", range: "15% – 20%", note: "Standard beauty services" },
                            { service: "Spa / Massage", range: "15% – 20%", note: "Often already included" },
                        ].map((row) => (
                            <div key={row.service} className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg border border-slate-100 dark:border-slate-700">
                                <h3 className="font-bold text-slate-900 dark:text-white mb-1">{row.service}</h3>
                                <p className="text-brand font-black text-lg">{row.range}</p>
                                <p className="text-sm text-slate-500">{row.note}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Frequently Asked Questions
                </h2>
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger>Should I tip on the pre-tax or post-tax amount?</AccordionTrigger>
                        <AccordionContent>
                            Traditionally, tipping etiquette in the US calls for tipping based on the pre-tax
                            subtotal of your bill. However, many people choose to tip on the post-tax total as
                            a simpler approach, and in practice this results in only a small difference for
                            most bills. Our calculator uses the amount you enter, so you can type in either
                            the pre- or post-tax figure.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>How do I split the bill unequally?</AccordionTrigger>
                        <AccordionContent>
                            This calculator splits the total equally among all people. If your group ordered
                            very different amounts and wants to split proportionally, enter each
                            person&apos;s individual order total into the bill field and set Number of People
                            to 1 to get their personal tip and total.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger>Is tipping mandatory?</AccordionTrigger>
                        <AccordionContent>
                            In the United States, tipping for table-service restaurants is a strong cultural
                            norm and a critical part of many service workers&apos; income. While not legally
                            required (unless a restaurant adds an automatic gratuity, which is common for
                            large groups), not tipping is considered rude. In some other countries, tipping is
                            not expected or may even be considered offensive, so always check local customs.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                        <AccordionTrigger>What is an automatic gratuity?</AccordionTrigger>
                        <AccordionContent>
                            Many restaurants automatically add a gratuity (often 18%–20%) to the bill for
                            large parties (typically 6 or more). Always check your bill before tipping
                            additionally — if a gratuity is already included, an extra tip is at your
                            discretion. Automatic gratuities are not optional; they are legally treated as a
                            service charge.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>
        </div>
    );
}
