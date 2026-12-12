const TIP_CHART_BILLS = [10, 20, 25, 30, 40, 50, 60, 75, 80, 90, 100, 120, 150, 200];
const tipUsd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

export function TipCalculatorContent() {
    return (
        <div className="cq-content">
            <section className="space-y-6">
                <h2 className="cq-heading mb-4">
                    How to calculate a tip and split the bill
                </h2>
                <div className="cq-prose">
                    <p>
                        Multiply the bill by the tip percentage, then divide the bill plus tip by the number of people. On an $80 bill, a 20% tip is $16. The total is $96, so four people pay $24 each.
                    </p>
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
                <h2 className="cq-heading mb-4">
                    How to calculate a 15% or 20% tip in your head
                </h2>
                <div className="cq-prose">
                    <p>
                        <strong>20% tip:</strong> move the decimal point one place left to get 10%, then double it. On a $90 bill, 10% is $9, so a 20% tip is $18.
                    </p>
                    <p>
                        <strong>15% tip:</strong> take 10%, then add half of it. On a $60 bill, 10% is $6 and half of that is $3, so a 15% tip is $9.
                    </p>
                    <p>
                        <strong>18% tip:</strong> work out 20% and subtract 2% (one fifth of 10%). On a $50 bill, 20% is $10 and 2% is $1, so an 18% tip is $9.
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="cq-heading mb-4">
                    Tip chart: 15%, 18%, 20% and 25%
                </h2>
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[28rem] border-collapse text-left text-cq-small">
                        <caption className="sr-only">Tip amount by bill total and tip percentage</caption>
                        <thead>
                            <tr className="border-b border-cq-border">
                                {["Bill", "15% tip", "18% tip", "20% tip", "25% tip"].map((h) => (
                                    <th key={h} scope="col" className="px-3 py-2 font-semibold text-cq-text">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {TIP_CHART_BILLS.map((bill) => (
                                <tr key={bill} className="border-b border-cq-border">
                                    <th scope="row" className="px-3 py-2 font-semibold text-cq-text">{tipUsd(bill)}</th>
                                    {[15, 18, 20, 25].map((pct) => (
                                        <td key={pct} className="px-3 py-2 text-cq-text">{tipUsd((bill * pct) / 100)}</td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="cq-heading mb-4">
                    How Much Should You Tip?
                </h2>
                <div className="cq-prose">
                    <p>
                        Tipping norms vary by country, industry, and type of service. In the United States,
                        the following guidelines are widely accepted:
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                        {[
                            { service: "Restaurant (Sit-Down)", range: "18% – 22%", note: "Based on pre-tax total" },
                            { service: "Food Delivery", range: "15% – 20%", note: "Minimum $3–$5 for small orders" },
                            { service: "Taxi / Rideshare", range: "15% – 20%", note: "Up to 25% for exceptional service" },
                            { service: "Hotel Housekeeping", range: "$2–$5 per night", note: "Daily, not just at checkout" },
                            { service: "Hair / Salon", range: "15% – 20%", note: "Standard beauty services" },
                            { service: "Spa / Massage", range: "15% – 20%", note: "Often already included" },
                        ].map((row) => (
                            <div key={row.service} className="cq-callout rounded-lg">
                                <h3 className="cq-subheading mb-3">{row.service}</h3>
                                <p className="text-brand font-black text-lg">{row.range}</p>
                                <p className="text-sm text-cq-text-muted">{row.note}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="cq-heading mb-4">
                    Frequently Asked Questions
                </h2>
                <div className="content-faq w-full">
                    <details className="content-faq-item">
                        <summary className="content-faq-question">Should I tip on the pre-tax or post-tax amount?</summary>
                        <div className="content-faq-answer">
                            Traditionally, tipping etiquette in the US calls for tipping based on the pre-tax
                            subtotal of your bill. However, many people choose to tip on the post-tax total as
                            a simpler approach, and in practice this results in only a small difference for
                            most bills. Our calculator uses the amount you enter, so you can type in either
                            the pre- or post-tax figure.
                        </div>
                    </details>
                    <details className="content-faq-item">
                        <summary className="content-faq-question">How do I split the bill unequally?</summary>
                        <div className="content-faq-answer">
                            This calculator splits the total equally among all people. If your group ordered
                            very different amounts and wants to split proportionally, enter each
                            person&apos;s individual order total into the bill field and set Number of People
                            to 1 to get their personal tip and total.
                        </div>
                    </details>
                    <details className="content-faq-item">
                        <summary className="content-faq-question">Is tipping mandatory?</summary>
                        <div className="content-faq-answer">
                            In the United States, tipping for table-service restaurants is a strong cultural
                            norm and a critical part of many service workers&apos; income. While not legally
                            required (unless a restaurant adds an automatic gratuity, which is common for
                            large groups), not tipping is considered rude. In some other countries, tipping is
                            not expected or may even be considered offensive, so always check local customs.
                        </div>
                    </details>
                    <details className="content-faq-item">
                        <summary className="content-faq-question">What is an automatic gratuity?</summary>
                        <div className="content-faq-answer">
                            Many restaurants automatically add a gratuity (often 18%–20%) to the bill for
                            large parties (typically 6 or more). Always check your bill before tipping
                            additionally — if a gratuity is already included, an extra tip is at your
                            discretion. Automatic gratuities are not optional; they are legally treated as a
                            service charge.
                        </div>
                    </details>
                </div>
            </section>
        </div>
    );
}
