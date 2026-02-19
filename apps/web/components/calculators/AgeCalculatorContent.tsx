import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@workspace/ui/components/accordion";

export function AgeCalculatorContent() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
            <section className="space-y-6">
                <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                    Precision Age Calculator: Your Life in Perspective
                </h2>
                <div className="prose dark:prose-invert max-w-none font-medium leading-relaxed">
                    <p>
                        Ever wondered exactly how many months, weeks, or even
                        minutes you&apos;ve been alive? Our **Age Calculator**
                        is designed to provide you with a high-precision
                        breakdown of your lifespan. While calculating age seems
                        simple, differences in leap years and varying month
                        lengths make manual calculations prone to error. This
                        tool uses standard astronomical and calendar algorithms
                        to ensure 100% accuracy.
                    </p>
                    <p>
                        Beyond just years, we provide a complete holistic view
                        of your time. From tracking your next milestone with a
                        dedicated **Birthday Countdown** to discovering your
                        **Zodiac Profile**, CalQuanta offers more than just a
                        number—we provide context to your journey through time.
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                    Why Use a Specialized Age Tool?
                </h2>
                <div className="grid md:grid-cols-2 gap-6 mt-6">
                    <div className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl">
                        <h3 className="text-lg font-black text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                            Insurance & Legal
                        </h3>
                        <p className="text-sm leading-relaxed">
                            Many insurance premiums and legal documents require
                            your &quot;age as of&quot; a specific date. Our tool
                            allows you to set a **Target Date** to determine
                            your precise age at any point in the past or future.
                        </p>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl">
                        <h3 className="text-lg font-black text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                            Health & Fitness
                        </h3>
                        <p className="text-sm leading-relaxed">
                            Metabolic rates (BMR) and heart rate zones change as
                            you age. Knowing your exact age helps in fine-tuning
                            health calculations for more accurate fitness
                            results.
                        </p>
                    </div>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                    Frequently Asked Questions
                </h2>
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="font-bold text-left">
                            How does the calculator handle leap years?
                        </AccordionTrigger>
                        <AccordionContent className="text-slate-600 dark:text-slate-400 font-medium">
                            The calculator automatically identifies leap years
                            (years with 366 days) in your lifespan. It adds a
                            day for every February 29th that occurs between your
                            birth date and the target date, ensuring the total
                            day count is perfectly accurate.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="font-bold text-left">
                            Is it possible to calculate age in the future?
                        </AccordionTrigger>
                        <AccordionContent className="text-slate-600 dark:text-slate-400 font-medium">
                            Yes! By changing the &quot;Calculate at Date&quot;
                            field to a future date, you can see how old you will
                            be when you retire, when a child graduates, or for
                            any upcoming milestone.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="font-bold text-left">
                            Which Zodiac system does this use?
                        </AccordionTrigger>
                        <AccordionContent className="text-slate-600 dark:text-slate-400 font-medium">
                            We use the standard Tropical Zodiac system common in
                            Western astrology. This assigns signs based on the
                            sun&apos;s position relative to Earth&apos;s seasons
                            (e.g., Aries starting at the Spring Equinox).
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                        <AccordionTrigger className="font-bold text-left">
                            Why do different sites show different total months?
                        </AccordionTrigger>
                        <AccordionContent className="text-slate-600 dark:text-slate-400 font-medium">
                            Precision matters. Some tools simplify months as
                            30-day blocks. CalQuanta use calendar-aware logic,
                            meaning a month is only counted when the actual
                            ordinal day rolls over (e.g., from Jan 15 to Feb
                            15).
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>
        </div>
    );
}
