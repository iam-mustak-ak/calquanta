import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@workspace/ui/components/accordion";

export function IdealWeightCalculatorContent() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
            {/* Section 1: Intro */}
            <section className="space-y-6">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                    What is Ideal Body Weight (IBW)?
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        Ideal Body Weight (IBW) is a weight target that is statistically associated with optimal health, life expectancy, and physical performance. Originally developed by the medical and insurance industries in the mid-20th century, these calculations are widely used by healthcare providers to compute medication dosages (such as anesthesia and chemotherapy) and mechanical ventilator settings.
                    </p>
                    <p>
                        Because people have unique frame sizes, muscle mass, and fat distribution, there is no single &quot;perfect&quot; weight. Therefore, our tool offers a comprehensive overview by calculating values from four different scientific formulas alongside the World Health Organization&apos;s **Healthy BMI Range** to provide a realistic weight window for your height.
                    </p>
                </div>
            </section>

            {/* Section 2: How to Use */}
            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    How to Use the Ideal Weight Calculator
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        Getting your weight recommendations is quick and easy. Follow these steps to get the most accurate results:
                    </p>
                    <ol className="list-decimal pl-6 space-y-2">
                        <li>
                            <strong>Select Your Gender:</strong> Choose Male or Female. Since skeletal mass, muscle density, and fat distribution differ naturally by biological sex, the formulas use distinct coefficients for each.
                        </li>
                        <li>
                            <strong>Enter Your Height:</strong> Select your preferred unit system (Imperial in feet/inches, or Metric in centimeters) and enter your height.
                        </li>
                        <li>
                            <strong>(Optional) Enter Your Current Weight:</strong> Inputting your current weight allows the calculator to compare it to your ideal weight and healthy BMI limits, calculating exactly how much weight you might want to gain or lose to reach these benchmarks.
                        </li>
                        <li>
                            <strong>Adjust Your Body Frame Size:</strong> You can select a frame size directly (Small, Medium, or Large). If you are unsure, select <strong>&quot;By Wrist&quot;</strong> and enter your wrist circumference. The calculator will automatically compute your height-to-wrist ratio and adjust your target weight accordingly (Small frame subtracts 10%, Large frame adds 10%).
                        </li>
                        <li>
                            <strong>Calculate:</strong> Click the &quot;Calculate Ideal Weight&quot; button to view your results instantly, including average targets, Healthy BMI ranges, and individual formula breakdowns.
                        </li>
                    </ol>
                </div>
            </section>

            {/* Section 3: The Formulas */}
            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    The Four Core Formulas Explained
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        All major ideal weight formulas use 5 feet (60 inches or 152.4 cm) as a baseline height and apply additions/subtractions for every inch above or below that threshold. Here is how they calculate weights (where H is height in inches):
                    </p>
                    
                    <div className="space-y-6 mt-4">
                        <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-lg border border-slate-100 dark:border-slate-800">
                            <h4 className="font-bold text-slate-900 dark:text-white mb-2">1. Devine Formula (1974)</h4>
                            <p className="text-sm">Originally introduced by Dr. Barry J. Devine for clinical clearance of drug dosages:</p>
                            <ul className="list-disc pl-6 text-sm mt-2">
                                <li><strong>Male:</strong> 50.0 kg + 2.3 kg per inch over 60 inches</li>
                                <li><strong>Female:</strong> 45.5 kg + 2.3 kg per inch over 60 inches</li>
                            </ul>
                        </div>

                        <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-lg border border-slate-100 dark:border-slate-800">
                            <h4 className="font-bold text-slate-900 dark:text-white mb-2">2. Robinson Formula (1983)</h4>
                            <p className="text-sm">Developed by Dr. J. D. Robinson as an empirical modification of the Devine formula to improve accuracy:</p>
                            <ul className="list-disc pl-6 text-sm mt-2">
                                <li><strong>Male:</strong> 52.0 kg + 1.9 kg per inch over 60 inches</li>
                                <li><strong>Female:</strong> 49.0 kg + 1.7 kg per inch over 60 inches</li>
                            </ul>
                        </div>

                        <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-lg border border-slate-100 dark:border-slate-800">
                            <h4 className="font-bold text-slate-900 dark:text-white mb-2">3. Miller Formula (1983)</h4>
                            <p className="text-sm">Introduced by Dr. D. R. Miller as another empirical modification to adjust weight estimations:</p>
                            <ul className="list-disc pl-6 text-sm mt-2">
                                <li><strong>Male:</strong> 56.2 kg + 1.41 kg per inch over 60 inches</li>
                                <li><strong>Female:</strong> 53.1 kg + 1.36 kg per inch over 60 inches</li>
                            </ul>
                        </div>

                        <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-lg border border-slate-100 dark:border-slate-800">
                            <h4 className="font-bold text-slate-900 dark:text-white mb-2">4. Hamwi Formula (1964)</h4>
                            <p className="text-sm">Introduced by Dr. J. R. Hamwi, this is the oldest and simplest equation, often used in casual health consultations:</p>
                            <ul className="list-disc pl-6 text-sm mt-2">
                                <li><strong>Male:</strong> 48.0 kg + 2.7 kg per inch over 60 inches</li>
                                <li><strong>Female:</strong> 45.5 kg + 2.2 kg per inch over 60 inches</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 4: Frame Sizes */}
            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    The Importance of Body Frame Size
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        A primary limitation of standard ideal body weight formulas is their neglect of individual bone structures and skeletal mass. A tall person with a small skeletal structure (narrow bones) will naturally have a lower ideal weight than someone of the same height with a larger skeletal frame (broad shoulders and thick bones).
                    </p>
                    <p>
                        To adjust for this, researchers use the **height-to-wrist ratio** (calculated as height in cm / wrist circumference in cm). Our advanced mode maps your wrist measurements to:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li><strong>Small Frame (Ratio &gt; 10.4 for men, &gt; 11.0 for women):</strong> Subtracts 10% from the formula results.</li>
                        <li><strong>Medium Frame (Ratio 9.6 – 10.4 for men, 10.1 – 11.0 for women):</strong> Formula values remain unchanged.</li>
                        <li><strong>Large Frame (Ratio &lt; 9.6 for men, &lt; 10.1 for women):</strong> Adds 10% to the formula results.</li>
                    </ul>
                </div>

            </section>

            {/* Section 5: Limitations */}
            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Limitations of Ideal Weight Formulas
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        While these calculations are helpful benchmarks, they are not perfect diagnostic tools. Consider the following caveats:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>
                            <strong>Does not measure body fat:</strong> Ideal weight formulas only account for height and skeletal size. A highly muscular athlete might weigh significantly more than their &quot;ideal&quot; weight but have exceptionally low body fat and excellent cardiovascular health.
                        </li>
                        <li>
                            <strong>Not fully validated for heights under 5 feet:</strong> These formulas apply linear decreases for short heights, which can sometimes produce unrealistically low results. The **Healthy BMI Range** is a safer guideline for shorter individuals.
                        </li>
                        <li>
                            <strong>Clinical vs. Lifestyle Target:</strong> These equations were primarily engineered for medical dosages. For daily fitness and health, waist-to-height ratio, physical energy levels, blood pressure, and cholesterol panels are far superior indicators of general health.
                        </li>
                    </ul>
                </div>
            </section>

            {/* Section 6: FAQ */}
            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Frequently Asked Questions
                </h2>
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger>
                            Which formula is the most accurate?
                        </AccordionTrigger>
                        <AccordionContent>
                            There is no single &quot;most accurate&quot; formula. The Devine formula is the most widely used in medical settings for drug dosing, whereas the Robinson and Miller formulas are empirical revisions designed to fit statistical averages better. Our calculator provides an average of all four to balance out the minor variations.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>
                            What if my weight is outside the ideal range?
                        </AccordionTrigger>
                        <AccordionContent>
                            Being slightly above or below your calculated ideal weight is normal and does not necessarily indicate a health issue. Focus on maintaining a weight that keeps you feeling energetic, active, and keeps your biological markers (like blood sugar and blood pressure) in healthy ranges. If you are far outside the healthy BMI range, consider speaking with a doctor or nutritionist.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger>
                            Does age affect the ideal weight?
                        </AccordionTrigger>
                        <AccordionContent>
                            Standard IBW formulas do not take age into account. However, as people age, muscle mass naturally decreases and fat percentage may increase. Some geriatric guidelines suggest that a slightly higher BMI (25–27) can be protective for older adults, so older individuals may want to target the upper end of the healthy range.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>
        </div>
    );
}
