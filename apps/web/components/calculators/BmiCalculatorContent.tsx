import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@workspace/ui/components/accordion";

export function BmiCalculatorContent() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
            <section className="space-y-6">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                    Comprehensive BMI Calculator & Weight Analysis
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        Body Mass Index (BMI) is a simple, widely used screening
                        method to categorize individuals based on their height
                        and weight. It provides a quick and effective way to
                        assess whether a person has a healthy body weight for a
                        given height. While not a direct measure of body fat,
                        BMI is a reliable indicator of body fatness for most
                        people and is used by healthcare professionals alongside
                        other factors to assess health risks associated with
                        being underweight, overweight, or obese.
                    </p>
                    <p>
                        Our **BMI Calculator** uses standard formulas to compute
                        your BMI instantly. Whether you use metric units
                        (kilograms and meters) or imperial units (pounds and
                        inches), this tool provides you with your precise BMI
                        score, your weight category, and a suggested healthy
                        weight range tailored specifically to your height. Uses
                        standard methodology applicable to adult men and women.
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Understanding BMI Categories
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        The World Health Organization (WHO) defines standard BMI
                        categories for adults. Understanding where you fall can
                        help you make informed decisions about your health and
                        diet.
                    </p>
                    <div className="grid md:grid-cols-2 gap-6 mt-6">
                        <div className="bg-blue-50 dark:bg-slate-800 p-4 rounded-lg border border-blue-100 dark:border-slate-700">
                            <h3 className="text-lg font-bold text-blue-700 dark:text-blue-400 mb-2">
                                Underweight
                            </h3>
                            <p className="font-bold text-xl mb-1">
                                BMI &lt; 18.5
                            </p>
                            <p className="text-sm">
                                Being underweight may indicate malnutrition, an
                                eating disorder, or other health issues. It can
                                weaken your immune system and lead to bone
                                fragility. Consulting a healthcare provider is
                                recommended.
                            </p>
                        </div>
                        <div className="bg-green-50 dark:bg-slate-800 p-4 rounded-lg border border-green-100 dark:border-slate-700">
                            <h3 className="text-lg font-bold text-green-700 dark:text-green-400 mb-2">
                                Normal Weight
                            </h3>
                            <p className="font-bold text-xl mb-1">
                                BMI 18.5 – 24.9
                            </p>
                            <p className="text-sm">
                                This is considered a healthy weight range.
                                People in this category generally have a lower
                                risk of serious health conditions like heart
                                disease and type 2 diabetes. Maintain this with
                                a balanced diet and exercise.
                            </p>
                        </div>
                        <div className="bg-yellow-50 dark:bg-slate-800 p-4 rounded-lg border border-yellow-100 dark:border-slate-700">
                            <h3 className="text-lg font-bold text-yellow-700 dark:text-yellow-400 mb-2">
                                Overweight
                            </h3>
                            <p className="font-bold text-xl mb-1">
                                BMI 25 – 29.9
                            </p>
                            <p className="text-sm">
                                Being overweight increases the risk of
                                cardiovascular disease and other metabolic
                                conditions. A structured plan involving moderate
                                calorie deficit and regular activity can help
                                manage weight.
                            </p>
                        </div>
                        <div className="bg-red-50 dark:bg-slate-800 p-4 rounded-lg border border-red-100 dark:border-slate-700">
                            <h3 className="text-lg font-bold text-red-700 dark:text-red-400 mb-2">
                                Obese
                            </h3>
                            <p className="font-bold text-xl mb-1">
                                BMI &ge; 30
                            </p>
                            <p className="text-sm">
                                Obesity is strongly linked to health problems
                                such as high blood pressure, diabetes, and heart
                                disease. It is categorized further into Class I
                                (30-34.9), Class II (35-39.9), and Class III
                                (40+). Professional medical advice is often
                                helpful.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Limitations of BMI
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        While BMI is a useful screening tool, it does not
                        diagnose body fatness or health directly. It has several
                        limitations that users should be aware of:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>
                            <strong>Muscle vs. Fat:</strong> BMI does not
                            distinguish between muscle mass and fat. Athletes or
                            bodybuilders may have a high BMI due to increased
                            muscle weight, placing them in the
                            &quot;overweight&quot; or &quot;obese&quot; category
                            despite having low body fat and being metabolically
                            healthy.
                        </li>
                        <li>
                            <strong>Age Factors:</strong> As people age, they
                            often lose muscle and gain fat. An older adult might
                            have a &quot;normal&quot; BMI but still have excess
                            body fat (sarcopenic obesity).
                        </li>
                        <li>
                            <strong>Pregnancy:</strong> This calculator is not
                            suitable for pregnant women. Weight gain during
                            pregnancy is necessary and expected; consult your
                            obstetrician for healthy weight gain guidelines.
                        </li>
                        <li>
                            <strong>Distribution of Fat:</strong> BMI
                            doesn&apos;t account for where fat is stored.
                            Visceral fat (abdominal fat) is more dangerous than
                            subcutaneous fat in other areas, but BMI treats all
                            weight equally.
                        </li>
                    </ul>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Frequently Asked Questions
                </h2>
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger>
                            What is a healthy BMI for a woman vs. a man?
                        </AccordionTrigger>
                        <AccordionContent>
                            The standard BMI categories (Underweight, Normal,
                            Overweight, Obese) are the same for adult men and
                            women of all ages. However, women typically have
                            more body fat than men at the same BMI level. While
                            the categories are universal, individual body
                            composition goals may vary by gender.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>
                            Is BMI accurate for children?
                        </AccordionTrigger>
                        <AccordionContent>
                            No, standard adult BMI calculators should not be
                            used for children or teenagers. For ages 2 to 19,
                            BMI is interpreted relative to a child&apos;s age
                            and sex using growth charts (BMI-for-age
                            percentiles).
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger>
                            Does muscle weigh more than fat?
                        </AccordionTrigger>
                        <AccordionContent>
                            A pound of muscle weighs exactly the same as a pound
                            of fat, but muscle is much denser. This means muscle
                            takes up less space in the body than fat does. This
                            is why a muscular person might have a high BMI but
                            look lean, whereas a person with high body fat might
                            have the same BMI but appear larger.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                        <AccordionTrigger>
                            How can I lower my BMI?
                        </AccordionTrigger>
                        <AccordionContent>
                            To lower your BMI into a healthy range, you
                            generally need to lose weight. The most effective
                            approach combines a balanced, calorie-controlled
                            diet with regular physical activity. Aim for a
                            modest weight loss of 1-2 pounds per week for
                            sustainable results. Consult a doctor or dietitian
                            for a personalized plan.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>
        </div>
    );
}
