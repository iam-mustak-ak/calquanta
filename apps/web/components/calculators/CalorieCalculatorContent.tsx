import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@workspace/ui/components/accordion";

export function CalorieCalculatorContent() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
            <section className="space-y-6">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                    Master Your Nutrition with the TDEE Calculator
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        Understanding how many calories your body needs is the
                        fundamental first step to achieving any fitness goal.
                        Whether you want to lose weight, gain muscle, or simply
                        maintain your current physique, knowing your{" "}
                        <strong>Total Daily Energy Expenditure (TDEE)</strong>
                        is crucial. Our **Calorie Calculator** uses the
                        scientifically validated Mifflin-St Jeor equation to
                        provide you with a personalized estimate of your daily
                        calorie needs.
                    </p>
                    <p>
                        This tool considers your unique physiological
                        factors—age, gender, height, weight, and activity
                        level—to calculate your Basal Metabolic Rate (BMR) and
                        total calories burned. By tailoring your intake to this
                        number, you stop guessing and start making data-driven
                        decisions for your health.
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    How We Calculate Your Calories
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        The calculation involves two main steps. First, we
                        determine your **Basal Metabolic Rate (BMR)**. This is
                        the amount of energy your body burns at complete rest
                        just to keep you alive—powering your heart, lungs,
                        brain, and other organs. We use the Mifflin-St Jeor
                        equation, widely considered the most accurate formula
                        for estimating BMR in healthy individuals.
                    </p>
                    <p>
                        Next, we apply an **Activity Multiplier** based on your
                        lifestyle to find your TDEE. This accounts for the
                        calories you burn through movement, exercise, and daily
                        tasks. The result is your maintenance calories: the
                        amount you need to eat to stay exactly the same weight.
                    </p>
                </div>

                <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-xl border border-slate-100 dark:border-slate-700">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                        Activity Levels Explained
                    </h3>
                    <ul className="space-y-3">
                        <li className="flex gap-3">
                            <span className="font-bold text-brand min-w-[140px]">
                                Sedentary:
                            </span>
                            <span>
                                Little or no exercise, desk job. Most office
                                workers fall into this category.
                            </span>
                        </li>
                        <li className="flex gap-3">
                            <span className="font-bold text-brand min-w-[140px]">
                                Lightly Active:
                            </span>
                            <span>
                                Light exercise or sports 1-3 days a week.
                            </span>
                        </li>
                        <li className="flex gap-3">
                            <span className="font-bold text-brand min-w-[140px]">
                                Moderately Active:
                            </span>
                            <span>
                                Moderate exercise or sports 3-5 days a week.
                            </span>
                        </li>
                        <li className="flex gap-3">
                            <span className="font-bold text-brand min-w-[140px]">
                                Active:
                            </span>
                            <span>
                                Hard exercise or sports 6-7 days a week.
                            </span>
                        </li>
                        <li className="flex gap-3">
                            <span className="font-bold text-brand min-w-[140px]">
                                Very Active:
                            </span>
                            <span>
                                Very hard exercise, physical job, or training
                                2x/day.
                            </span>
                        </li>
                    </ul>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Weight Goals: Cutting, Bulking, and Maintenance
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <div className="grid md:grid-cols-3 gap-6">
                        <div>
                            <h3 className="text-lg font-bold text-green-600 dark:text-green-400 mb-2">
                                Weight Loss (Deficit)
                            </h3>
                            <p className="text-sm">
                                To lose fat, you must consume fewer calories
                                than you burn. A deficit of 500 calories per day
                                typically results in losing about 1 lb (0.45 kg)
                                per week. This is considered a safe and
                                sustainable rate.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                                Maintenance
                            </h3>
                            <p className="text-sm">
                                Eating at your TDEE means your weight stays
                                stable. This is ideal for performance athletes,
                                people happy with their current size, or those
                                taking a &quot;diet break&quot; to recover
                                metabolism.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-blue-600 dark:text-blue-400 mb-2">
                                Weight Gain (Surplus)
                            </h3>
                            <p className="text-sm">
                                To build muscle, you need a calorie surplus
                                allowing your body to repair and grow tissue. A
                                surplus of 250-500 calories per day minimizes
                                fat gain while maximizing muscle growth
                                (hypertrophy).
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Frequently Asked Questions
                </h2>
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger>
                            Is 1200 calories safe for everyone?
                        </AccordionTrigger>
                        <AccordionContent>
                            No. While 1200 calories is often cited as a minimum
                            for women, it covers only basic BMR for many small
                            individuals. Eating below your BMR for extended
                            periods can slow metabolism, lead to nutrient
                            deficiencies, and cause fatigue. Always calculate
                            your personal needs before restricting intake this
                            low.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>
                            How often should I recalculate my calories?
                        </AccordionTrigger>
                        <AccordionContent>
                            As you lose weight, your body requires less energy
                            to move and exist, meaning your TDEE drops.
                            It&apos;s recommended to recalculate your calorie
                            needs for every 5-10 lbs of weight lost or gained to
                            ensure your targets stay accurate and effective.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger>
                            Does the type of calorie matter?
                        </AccordionTrigger>
                        <AccordionContent>
                            For weight change (physics), a calorie is a calorie.
                            However, for health, satiety, and body composition,
                            food quality matters immensely. Protein has a higher
                            thermic effect and spares muscle, while fiber keeps
                            you full. Aim to hit your calorie target with
                            nutrient-dense whole foods (80%) and treats (20%).
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                        <AccordionTrigger>
                            What if I exercise but don&apos;t lose weight?
                        </AccordionTrigger>
                        <AccordionContent>
                            This often happens because people overestimate
                            calories burned from exercise and underestimate
                            calories eaten. Track your intake meticulously for a
                            week using a food scale. If scale weight isn&apos;t
                            moving but measurements are down, you might be
                            gaining muscle while losing fat (recomposition).
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-5">
                        <AccordionTrigger>
                            Why do men and women have different calorie needs?
                        </AccordionTrigger>
                        <AccordionContent>
                            Men typically have more lean muscle mass and heavier
                            bone structure than women of the same height, which
                            burns more calories at rest. Hormonal differences
                            also play a role in fat storage and metabolism. Our
                            calculator adjusts for these biological differences
                            using the gender variable in the equation.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>
        </div>
    );
}
