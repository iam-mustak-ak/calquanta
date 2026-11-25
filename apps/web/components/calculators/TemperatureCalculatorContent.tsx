import { Activity, Beaker, Globe, Lightbulb, Thermometer } from "@/components/content-icons";

export function TemperatureCalculatorContent() {
    return (
        <div className="cq-content">
            <section className="space-y-6">
                <h2 className="cq-heading mb-4">
                    Understanding Temperature Scales
                </h2>
                <div className="cq-prose">
                    <p className="text-lg leading-relaxed">
                        Temperature is a physical quantity that expresses hot
                        and cold. It is the manifestation of thermal energy,
                        present in all matter, which is the source of the
                        occurrence of heat, a flow of energy, when a body is in
                        contact with another that is colder.
                    </p>
                    <p>
                        In the modern world, different regions and scientific
                        fields use different scales to measure this phenomenon.
                        From the standard <strong>Celsius</strong> used globally to the{" "}
                        <strong>Fahrenheit</strong> system in the US, and the absolute{" "}
                        <strong>Kelvin</strong> scale used in physics, understanding the
                        relationship between these measurements is essential for
                        science, cooking, and global travel.
                    </p>
                </div>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8">
                <div className="cq-callout">
                    <div className="cq-callout-accent w-12 h-12 flex items-center justify-center mb-6">
                        <Globe className="text-brand w-6 h-6" />
                    </div>
                    <h3 className="cq-subheading mb-3">
                        The Global Standard
                    </h3>
                    <p className="text-sm text-cq-text-muted leading-relaxed">
                        Celsius (°C) is the most widely used scale. It is based
                        on the freezing (0°) and boiling (100°) points of water
                        at standard atmospheric pressure.
                    </p>
                </div>
                <div className="cq-callout">
                    <div className="cq-callout-accent w-12 h-12 flex items-center justify-center mb-6">
                        <Beaker className="text-brand w-6 h-6" />
                    </div>
                    <h3 className="cq-subheading mb-3">
                        Scientific Precision
                    </h3>
                    <p className="text-sm text-cq-text-muted leading-relaxed">
                        Kelvin (K) is the primary unit of temperature in the
                        Physical Sciences. 0 Kelvin is <strong>Absolute Zero</strong>, where
                        all molecular motion stops.
                    </p>
                </div>
            </div>

            <section className="space-y-6">
                <h2 className="cq-heading mb-4 flex items-center gap-3">
                    <Lightbulb className="w-6 h-6 text-brand" />
                    Temperature Conversion Formulas
                </h2>
                <div className="cq-prose overflow-x-auto">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="border-b border-cq-border">
                                <th className="text-left py-4 px-2">From</th>
                                <th className="text-left py-4 px-2">To</th>
                                <th className="text-left py-4 px-2">Formula</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            <tr>
                                <td className="py-4 px-2 font-bold italic">
                                    Celsius
                                </td>
                                <td className="py-4 px-2">Fahrenheit</td>
                                <td className="py-4 px-2 font-mono">
                                    (°C × 9/5) + 32
                                </td>
                            </tr>
                            <tr>
                                <td className="py-4 px-2 font-bold italic">
                                    Celsius
                                </td>
                                <td className="py-4 px-2">Kelvin</td>
                                <td className="py-4 px-2 font-mono">
                                    °C + 273.15
                                </td>
                            </tr>
                            <tr>
                                <td className="py-4 px-2 font-bold italic">
                                    Fahrenheit
                                </td>
                                <td className="py-4 px-2">Celsius</td>
                                <td className="py-4 px-2 font-mono">
                                    (°F - 32) × 5/9
                                </td>
                            </tr>
                            <tr>
                                <td className="py-4 px-2 font-bold italic">
                                    Kelvin
                                </td>
                                <td className="py-4 px-2">Celsius</td>
                                <td className="py-4 px-2 font-mono">
                                    K - 273.15
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="cq-heading mb-4">
                    Common Temperature Benchmarks
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="cq-callout text-center">
                        <p className="text-xs font-black text-cq-text-muted uppercase tracking-widest mb-2">
                            Water Freezes
                        </p>
                        <p className="text-2xl font-black text-blue-500">
                            0°C / 32°F
                        </p>
                    </div>
                    <div className="cq-callout text-center">
                        <p className="text-xs font-black text-cq-text-muted uppercase tracking-widest mb-2">
                            Body Temp
                        </p>
                        <p className="text-2xl font-black text-emerald-700">
                            37°C / 98.6°F
                        </p>
                    </div>
                    <div className="cq-callout text-center">
                        <p className="text-xs font-black text-cq-text-muted uppercase tracking-widest mb-2">
                            Water Boils
                        </p>
                        <p className="text-2xl font-black text-red-700">
                            100°C / 212°F
                        </p>
                    </div>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="cq-heading mb-4">
                    Frequently Asked Questions
                </h2>
                <div className="content-faq w-full">
                    <details className="content-faq-item">
                        <summary className="content-faq-question text-left py-4 hover:no-underline font-bold">
                            What is Absolute Zero?
                        </summary>
                        <div className="content-faq-answer text-cq-text-muted leading-relaxed">
                            Absolute zero is the lowest possible temperature
                            where nothing could be colder and no heat energy
                            remains in a substance. It is defined as exactly 0
                            Kelvin, or -273.15° Celsius.
                        </div>
                    </details>
                    <details className="content-faq-item">
                        <summary className="content-faq-question text-left py-4 hover:no-underline font-bold">
                            Why does the U.S. use Fahrenheit?
                        </summary>
                        <div className="content-faq-answer text-cq-text-muted leading-relaxed">
                            Historically, the Fahrenheit scale was developed in
                            the early 18th century and became the standard in
                            the British Empire. While most countries shifted to
                            metric in the late 20th century, the United States
                            maintained the system for customary and commercial
                            use.
                        </div>
                    </details>
                    <details className="content-faq-item">
                        <summary className="content-faq-question text-left py-4 hover:no-underline font-bold">
                            Is Kelvin capitalized?
                        </summary>
                        <div className="content-faq-answer text-cq-text-muted leading-relaxed">
                            When referring to the unit of measurement,
                            &quot;kelvin&quot; is written in lowercase (unless
                            at the start of a sentence). However, the symbol
                            &quot;K&quot; is always capitalized, and it does not
                            use the degree (°) symbol.
                        </div>
                    </details>
                </div>
            </section>

            <section className="cq-callout-accent p-8 text-center sm:p-12">
                <h2 className="cq-heading mb-4">
                    Precision Science Tools
                </h2>
                <p className="text-lg text-cq-text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
                    CalQuanta provides high-precision conversion tools for
                    engineers, students, and travelers. All calculations are
                    optimized for floating-point accuracy.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <span className="flex items-center gap-2 px-6 py-3 bg-cq-bg rounded-cq-lg font-bold text-sm border border-cq-blue/15 italic">
                        <Thermometer className="w-4 h-4 text-brand" />
                        Multi-Scale Support
                    </span>
                    <span className="flex items-center gap-2 px-6 py-3 bg-cq-bg rounded-cq-lg font-bold text-sm border border-cq-blue/15 italic">
                        <Activity className="w-4 h-4 text-brand" />
                        Instant Conversion
                    </span>
                </div>
            </section>
        </div>
    );
}
