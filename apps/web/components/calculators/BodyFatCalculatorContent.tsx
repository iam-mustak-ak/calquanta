import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@workspace/ui/components/accordion";
import { Ruler, ShieldCheck, TrendingDown, Users } from "lucide-react";

export function BodyFatCalculatorContent() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
            <section className="space-y-6">
                <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                    Understanding Body Fat Percentage
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p className="text-lg leading-relaxed">
                        While Body Mass Index (BMI) is a useful metric for
                        general populations, it doesn&apos;t distinguish between
                        muscle and fat. The **Body Fat Calculator** uses
                        specific body measurements to estimate your actual body
                        composition. This is a critical metric for athletes,
                        bodybuilders, and anyone focused on functional fitness
                        rather than just weight loss.
                    </p>
                    <p>
                        Our calculator utilizes the **U.S. Navy Method**, which
                        has been scientifically validated to provide a reliable
                        estimate of body fat using only a tape measure, making
                        it one of the most accessible and effective methods for
                        tracking progress at home.
                    </p>
                </div>
            </section>

            <div className="grid md:grid-cols-2 gap-8 py-8">
                <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-4xl border border-slate-100 dark:border-slate-800">
                    <div className="bg-brand/10 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
                        <Ruler className="text-brand w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">
                        Measurement Precision
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                        The accuracy depends heavily on how you measure. For
                        men, the waist at the naval and neck are key. For women,
                        the calculator adds the hip measurement to account for
                        biological differences in fat distribution.
                    </p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-4xl border border-slate-100 dark:border-slate-800">
                    <div className="bg-brand/10 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
                        <TrendingDown className="text-brand w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">
                        Lean Mass Tracking
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                        By knowing your body fat, you can calculate your **Lean
                        Body Mass (LBM)**. This allows you to ensure that the
                        weight you lose is fat, not hard-earned muscle.
                    </p>
                </div>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                    Why Track Body Fat?
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <ul className="list-disc pl-6 space-y-3">
                        <li>
                            <strong>Body Composition vs. Weight:</strong> Muscle
                            is denser than fat. You can look better and be
                            healthier while staying the same weight if your body
                            fat percentage drops.
                        </li>
                        <li>
                            <strong>Health Risk Assessment:</strong> High body
                            fat levels, particularly visceral fat (around the
                            waist), are linked to increased risks of
                            cardiovascular disease and type 2 diabetes.
                        </li>
                        <li>
                            <strong>Performance Goals:</strong> Many athletes
                            have &quot;ideal&quot; body fat ranges for peak
                            performance in specific sports (e.g., endurance
                            runners vs. powerlifters).
                        </li>
                        <li>
                            <strong>Dietary Planning:</strong> Knowing your lean
                            mass helps in calculating your Basal Metabolic Rate
                            (BMR) more accurately using the Katch-McArdle
                            formula.
                        </li>
                    </ul>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                    Frequently Asked Questions
                </h2>
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-left py-4 hover:no-underline font-bold">
                            How accurate is the U.S. Navy Method?
                        </AccordionTrigger>
                        <AccordionContent className="text-slate-500 leading-relaxed">
                            For most people, the Navy method is accurate within
                            3-4% of a DEXA scan (the gold standard). It is
                            significantly more reliable than BMI for people with
                            higher-than-average muscle mass.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-left py-4 hover:no-underline font-bold">
                            What is a &quot;healthy&quot; body fat percentage?
                        </AccordionTrigger>
                        <AccordionContent className="text-slate-500 leading-relaxed">
                            Healthy ranges vary by age and gender. Generally,
                            for men, 14-24% is considered average/healthy, while
                            for women, 21-31% is considered healthy. Athletes
                            usually maintain lower percentages.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-left py-4 hover:no-underline font-bold">
                            Can I lower my body fat without losing weight?
                        </AccordionTrigger>
                        <AccordionContent className="text-slate-500 leading-relaxed">
                            Yes, this is called &quot;Body Recomposition.&quot;
                            By focusing on resistance training and high protein
                            intake while eating at maintenance calories, you can
                            simultaneously build muscle and lose fat.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                        <AccordionTrigger className="text-left py-4 hover:no-underline font-bold">
                            How often should I measure?
                        </AccordionTrigger>
                        <AccordionContent className="text-slate-500 leading-relaxed">
                            Because body fat changes slowly, measuring once
                            every 2-4 weeks is sufficient to see real trends.
                            Avoid measuring daily as water retention can
                            slightly affect tape measure readings.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>

            <section className="bg-slate-900 rounded-4xl p-10 md:p-16 text-center text-white relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-full bg-brand/5 group-hover:bg-brand/10 transition-colors duration-700"></div>
                <h2 className="text-3xl md:text-4xl font-black mb-6 relative z-10">
                    Transform Your Physique
                </h2>
                <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10 relative z-10 leading-relaxed">
                    Use the metrics above to dial in your nutrition and
                    training. Remember, consistency is the ultimate variable in
                    changing your body composition.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
                    <span className="flex items-center gap-2 px-6 py-3 bg-white/5 rounded-2xl font-bold text-sm border border-white/10 italic">
                        <Users className="w-4 h-4 text-brand" />
                        Science-backed
                    </span>
                    <span className="flex items-center gap-2 px-6 py-3 bg-white/5 rounded-2xl font-bold text-sm border border-white/10 italic">
                        <ShieldCheck className="w-4 h-4 text-brand" />
                        Private & Secure
                    </span>
                </div>
            </section>
        </div>
    );
}
