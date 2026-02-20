import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@workspace/ui/components/accordion";
import { Activity, Beaker, Globe, Lightbulb, Thermometer } from "lucide-react";

export function TemperatureCalculatorContent() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
            <section className="space-y-6">
                <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                    Understanding Temperature Scales
                </h2>
                <div className="prose dark:prose-invert max-w-none">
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
                        From the standard **Celsius** used globally to the
                        **Fahrenheit** system in the US, and the absolute
                        **Kelvin** scale used in physics, understanding the
                        relationship between these measurements is essential for
                        science, cooking, and global travel.
                    </p>
                </div>
            </section>

            <div className="grid md:grid-cols-2 gap-8 py-8">
                <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-4xl border border-slate-100 dark:border-slate-800">
                    <div className="bg-brand/10 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
                        <Globe className="text-brand w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">
                        The Global Standard
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                        Celsius (°C) is the most widely used scale. It is based
                        on the freezing (0°) and boiling (100°) points of water
                        at standard atmospheric pressure.
                    </p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-4xl border border-slate-100 dark:border-slate-800">
                    <div className="bg-brand/10 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
                        <Beaker className="text-brand w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">
                        Scientific Precision
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                        Kelvin (K) is the primary unit of temperature in the
                        Physical Sciences. 0 Kelvin is **Absolute Zero**, where
                        all molecular motion stops.
                    </p>
                </div>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                    <Lightbulb className="w-6 h-6 text-brand" />
                    Temperature Conversion Formulas
                </h2>
                <div className="prose dark:prose-invert max-w-none overflow-x-auto">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="border-b border-slate-200 dark:border-slate-800">
                                <th className="text-left py-4 px-2">From</th>
                                <th className="text-left py-4 px-2">To</th>
                                <th className="text-left py-4 px-2">Formula</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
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
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                    Common Temperature Benchmarks
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 text-center">
                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">
                            Water Freezes
                        </p>
                        <p className="text-2xl font-black text-blue-500">
                            0°C / 32°F
                        </p>
                    </div>
                    <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 text-center">
                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">
                            Body Temp
                        </p>
                        <p className="text-2xl font-black text-emerald-500">
                            37°C / 98.6°F
                        </p>
                    </div>
                    <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 text-center">
                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">
                            Water Boils
                        </p>
                        <p className="text-2xl font-black text-red-500">
                            100°C / 212°F
                        </p>
                    </div>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                    Frequently Asked Questions
                </h2>
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-left py-4 hover:no-underline font-bold">
                            What is Absolute Zero?
                        </AccordionTrigger>
                        <AccordionContent className="text-slate-500 leading-relaxed">
                            Absolute zero is the lowest possible temperature
                            where nothing could be colder and no heat energy
                            remains in a substance. It is defined as exactly 0
                            Kelvin, or -273.15° Celsius.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-left py-4 hover:no-underline font-bold">
                            Why does the U.S. use Fahrenheit?
                        </AccordionTrigger>
                        <AccordionContent className="text-slate-500 leading-relaxed">
                            Historically, the Fahrenheit scale was developed in
                            the early 18th century and became the standard in
                            the British Empire. While most countries shifted to
                            metric in the late 20th century, the United States
                            maintained the system for customary and commercial
                            use.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-left py-4 hover:no-underline font-bold">
                            Is Kelvin capitalized?
                        </AccordionTrigger>
                        <AccordionContent className="text-slate-500 leading-relaxed">
                            When referring to the unit of measurement,
                            &quot;kelvin&quot; is written in lowercase (unless
                            at the start of a sentence). However, the symbol
                            &quot;K&quot; is always capitalized, and it does not
                            use the degree (°) symbol.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>

            <section className="bg-slate-900 rounded-4xl p-10 md:p-16 text-center text-white relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-full bg-brand/5 group-hover:bg-brand/10 transition-colors duration-700"></div>
                <h2 className="text-3xl md:text-4xl font-black mb-6 relative z-10">
                    Precision Science Tools
                </h2>
                <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10 relative z-10 leading-relaxed">
                    CalQuanta provides high-precision conversion tools for
                    engineers, students, and travelers. All calculations are
                    optimized for floating-point accuracy.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
                    <span className="flex items-center gap-2 px-6 py-3 bg-white/5 rounded-2xl font-bold text-sm border border-white/10 italic">
                        <Thermometer className="w-4 h-4 text-brand" />
                        Multi-Scale Support
                    </span>
                    <span className="flex items-center gap-2 px-6 py-3 bg-white/5 rounded-2xl font-bold text-sm border border-white/10 italic">
                        <Activity className="w-4 h-4 text-brand" />
                        Instant Conversion
                    </span>
                </div>
            </section>
        </div>
    );
}
