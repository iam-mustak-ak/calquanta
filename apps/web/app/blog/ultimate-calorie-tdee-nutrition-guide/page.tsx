import { SOCIAL_IMAGE } from "@/data/seo";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import {
    Activity,
    Apple,
    ChevronRight,
    Scale,
    TrendingUp,
    Zap,
} from "@/components/content-icons";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Calorie Counting and TDEE: A Complete Guide",
    description:
        "Learn how calories, BMR and TDEE work, and how many calories you need to lose weight, build muscle or maintain your weight.",
    keywords: [
        "calorie calculator guide",
        "TDEE explained",
        "calculate BMR Mifflin-St Jeor",
        "calories for weight loss",
        "lean muscle gain surplus",
        "how many calories do I burn a day",
        "metabolic rate factors",
        "nutrition planning 101",
    ],
    alternates: {
        canonical: "/blog/ultimate-calorie-tdee-nutrition-guide",
    },
    openGraph: {
        images: [SOCIAL_IMAGE],
        title: "Master Your Metabolism: The Ultimate TDEE and Calorie Guide | CalQuanta",
        description:
            "Stop guessing and start quantifying. Learn the science of energy expenditure and transform your body with data-driven nutrition.",
        type: "article",
        url: "https://www.calquanta.com/blog/ultimate-calorie-tdee-nutrition-guide",
    },
};

const TOC = [
    {
        id: "the-components-of-tdee",
        label: "1. The Components of TDEE"
    },
    {
        id: "the-mifflin-st-jeor-formula",
        label: "2. The Mifflin-St Jeor Formula"
    },
    {
        id: "defining-your-calorie-targets",
        label: "3. Defining Your Calorie Targets"
    },
    {
        id: "macros-vs-calories-does-quality-matter",
        label: "4. Macros vs. Calories: Does Quality Matter?"
    },
    {
        id: "the-truth-about-starvation-mode",
        label: "5. The Truth About \"Starvation Mode\""
    },
    {
        id: "troubleshooting-your-progress",
        label: "6. Troubleshooting Your Progress"
    },
    {
        id: "own-your-transformation",
        label: "Own Your Transformation"
    },
    {
        id: "conclusion-the-road-to-success",
        label: "Conclusion: The Road to Success"
    }
];

export default function CalorieBlog() {

    return (
        <ArticleLayout slug="ultimate-calorie-tdee-nutrition-guide" title="Master Your Metabolism" intro={<>Nutrition isn&apos;t magic—it&apos;s math. Learn the science of TDEE, BMR, and energy balance to finally take control of your physical transformation.</>} toc={TOC}>

                    {/* Blog Content */}
                    <div className="-lg">
                        <section className="space-y-6">
                            <p className="lead border-l-4 border-orange-500 italic">
                                &quot;If you aren&apos;t tracking, you are
                                guessing. In the world of body transformation,
                                the Total Daily Energy Expenditure (TDEE) is the
                                only baseline that matters.&quot;
                            </p>
                            <p>
                                We are bombarded daily with conflicting
                                nutritional advice. From keto and carnivore to
                                vegan and intermittent fasting, everyone has a
                                &quot;secret&quot; to weight loss. But behind
                                every successful diet—regardless of name—is a
                                singular, immutable law of thermodynamics:{" "}
                                <strong>Energy Balance.</strong>
                            </p>
                            <p>
                                At CalQuanta, we cut through the hype with
                                quantitative analysis. Our
                                <Link
                                    href="/tools/calorie-calculator"
                                    className="text-brand font-bold hover:underline mx-1"
                                >
                                    Calorie Calculator
                                </Link>
                                uses the industry-standard <strong>Mifflin-St Jeor
                                equation</strong> to help you identify exactly where
                                your body&apos;s energy needs sit today. In this
                                guide, we will break down the components of
                                metabolism and show you how to build a nutrition
                                plan that actually works.
                            </p>
                        </section>

                        <section className="mt-16 space-y-8">
                            <h2 id="the-components-of-tdee">
1.
                                The Components of TDEE
</h2>
                            <p>
                                Total Daily Energy Expenditure (TDEE) is the sum
                                total of all the calories your body burns in a
                                24-hour period. It is comprised of four distinct
                                &quot;energy buckets&quot;:
                            </p>

                            <div className="space-y-6 my-10">
                                <div className="cq-panel">
                                    <h3 className="flex items-center gap-2 text-brand">
                                        BMR: Basal Metabolic Rate (~70%)
                                    </h3>
                                    <p>
                                        This is the &quot;cost of doing
                                        business&quot; for your body. It covers
                                        keeping your heart beating, lungs
                                        breathing, and brain functioning. Even
                                        if you stayed in bed all day without
                                        moving, you would burn your BMR.
                                    </p>
                                </div>

                                <div className="cq-panel">
                                    <h3 className="flex items-center gap-2 text-emerald-700">
                                        NEAT: Non-Exercise Activity
                                        Thermogenesis (~15%)
                                    </h3>
                                    <p>
                                        This is the energy burned by everything
                                        that isn&apos;t deliberate exercise:
                                        walking to your car, fidgeting at your
                                        desk, gardening, and even posture. For
                                        many, increasing NEAT is more effective
                                        for weight loss than the gym.
                                    </p>
                                </div>

                                <div className="cq-panel">
                                    <h3 className="flex items-center gap-2 text-indigo-700">
                                        TEF: Thermic Effect of Food (~10%)
                                    </h3>
                                    <p>
                                        Your body uses energy to digest food.
                                        Protein has the highest thermic effect
                                        (burning up to 30% of its own calories
                                        just to be processed), while fats and
                                        simple carbs have the lowest.
                                    </p>
                                </div>

                                <div className="cq-panel">
                                    <h3 className="flex items-center gap-2 text-rose-700">
                                        EAT: Exercise Activity Thermogenesis
                                        (~5%)
                                    </h3>
                                    <p>
                                        Ironically, your workout is often the
                                        smallest contributor to your daily burn.
                                        This is why you &quot;cannot outrun a
                                        bad diet.&quot; An hour of running
                                        barely negates a single slice of pizza.
                                    </p>
                                </div>
                            </div>
                        </section>

                        <section className="mt-16 space-y-8">
                            <h2 id="the-mifflin-st-jeor-formula">
2. The Mifflin-St Jeor Formula
</h2>
                            <p>
                                To calculate your BMR, our
                                <Link
                                    href="/tools/calorie-calculator"
                                    className="text-brand font-bold hover:underline mx-1"
                                >
                                    TDEE Tool
                                </Link>
                                applies the Mifflin-St Jeor equation. Developed
                                in 1990, it is considered more accurate than the
                                older Harris-Benedict formula for modern
                                populations.
                            </p>
                            <p className="cq-callout font-mono text-center">
                                Men: (10 × weight in kg) + (6.25 × height in cm)
                                - (5 × age in years) + 5
                                <br />
                                Women: (10 × weight in kg) + (6.25 × height in
                                cm) - (5 × age in years) - 161
                            </p>
                            <p>
                                Once the BMR is calculated, we apply an activity
                                multiplier. If you are struggling with accurate
                                weight measurements, consider using our
                                <Link
                                    href="/tools/body-fat-calculator"
                                    className="text-brand font-bold hover:underline mx-1"
                                >
                                    Body Fat Tool
                                </Link>
                                to ensure you aren&apos;t mistaking muscle gain
                                for fat retention.
                            </p>
                        </section>

                        <section className="mt-16 space-y-8">
                            <h2 id="defining-your-calorie-targets">
3. Defining Your Calorie Targets
</h2>
                            <p>
                                Depending on your goal, you will need to adjust
                                your intake relative to your maintenance TDEE.
                            </p>
                            <div className="grid md:grid-cols-3 gap-8 my-10">
                                <div className="p-8 bg-linear-to-br from-emerald-500/5 to-emerald-500/10 border border-emerald-500/20 rounded-cq-lg">
                                    <TrendingUp className="text-emerald-700 mb-4" />
                                    <h3>
                                        The Deficit (Lose Fat)
                                    </h3>
                                    <p className="opacity-80">
                                        Subtract 500 calories from your TDEE.
                                        This yields ~1 lb of weight loss per
                                        week, which is the &quot;gold
                                        standard&quot; for muscle retention.
                                    </p>
                                </div>
                                <div className="p-8 bg-linear-to-br from-brand/5 to-brand/10 border border-brand/20 rounded-cq-lg">
                                    <Activity className="text-brand mb-4" />
                                    <h4>
                                        Maintenance
                                    </h4>
                                    <p className="opacity-80">
                                        Eat exactly your TDEE. This is best for
                                        improving performance or during
                                        high-stress periods where dieting would
                                        be counter-productive.
                                    </p>
                                </div>
                                <div className="p-8 bg-linear-to-br from-indigo-500/5 to-indigo-500/10 border border-indigo-500/20 rounded-cq-lg">
                                    <Zap className="text-indigo-700 mb-4" />
                                    <h4>
                                        The Surplus (Build Muscle)
                                    </h4>
                                    <p className="opacity-80">
                                        Add 250-500 calories to your TDEE. This
                                        provides the spare energy necessary for
                                        muscular hypertrophy while minimizing
                                        fat gain.
                                    </p>
                                </div>
                            </div>
                        </section>

                        <section className="mt-16 space-y-8">
                            <h2 id="macros-vs-calories-does-quality-matter">
4. Macros vs. Calories: Does Quality Matter?
</h2>
                            <p>
                                A common debate in nutrition is &quot;If It Fits
                                Your Macros&quot; (IIFYM). From a weight loss
                                perspective, 2,000 calories of donuts and 2,000
                                calories of chicken and broccoli will result in
                                the same scale weight.
                            </p>
                            <p>
                                However, from a <strong>Body Composition</strong>{" "}
                                perspective, they couldn&apos;t be more
                                different.
                            </p>
                            <ul>
                                <li>
                                    <strong>Protein:</strong> Essential for
                                    repairing muscle. If you eat in a deficit
                                    without enough protein, your body will
                                    harvest its own muscle tissue for energy,
                                    resulting in the &quot;skinny fat&quot;
                                    look. Check your
                                    <Link
                                        href="/blog/understanding-bmi-health-metrics-guide"
                                        className="text-brand font-bold hover:underline mx-1"
                                    >
                                        long-term health metrics
                                    </Link>
                                    to see why muscle mass matters for
                                    longevity.
                                </li>
                                <li>
                                    <strong>Fats:</strong> Essential for hormone
                                    production (like testosterone and estrogen).
                                    Dropping fats too low for too long can lead
                                    to &quot;brain fog&quot; and metabolic
                                    down-regulation.
                                </li>
                                <li>
                                    <strong>Carbohydrates:</strong> The
                                    body&apos;s preferred fuel for
                                    high-intensity training. Think of carbs as
                                    the &quot;nitrous&quot; for your gym
                                    performance.
                                </li>
                            </ul>
                        </section>

                        <section className="mt-16 space-y-8">
                            <h2 id="the-truth-about-starvation-mode">
5. The Truth About &quot;Starvation Mode&quot;
</h2>
                            <p>
                                Many people fear that eating too little will
                                &quot;break&quot; their metabolism. While
                                &quot;Starvation Mode&quot; is largely a myth in
                                the context of healthy adults, <strong>Adaptive
                                Thermogenesis</strong> is very real.
                            </p>
                            <p>
                                When you lose weight, you are literally becoming
                                a smaller organism. A 250 lb man requires more
                                energy to move than a 180 lb man. Additionally,
                                your body becomes more efficient over time. This
                                is why you must recalculate your
                                <Link
                                    href="/tools/calorie-calculator"
                                    className="text-brand font-bold hover:underline mx-1"
                                >
                                    Calories
                                </Link>
                                every 10 lbs lost to stay ahead of the
                                &quot;plateau.&quot;
                            </p>
                            <p>
                                If you feel chronically fatigued, your body
                                might be subconsciously reducing your NEAT
                                (fidgeting less, walking slower) to save energy.
                                This is your body&apos;s real
                                &quot;defense&quot; mechanism against a deficit.
                            </p>
                        </section>

                        <section className="mt-16 space-y-8">
                            <h2 id="troubleshooting-your-progress">
6.
                                Troubleshooting Your Progress
</h2>
                            <p>
                                If you have been eating at a &quot;calculated
                                deficit&quot; for three weeks and the scale
                                hasn&apos;t moved, one of three things is
                                happening:
                            </p>
                            <ol>
                                <li>
                                    <strong>Inaccurate Tracking:</strong>{" "}
                                    &quot;Hidden&quot; calories in oils,
                                    dressings, and drinks are the #1 killer of
                                    progress. Use a food scale for 7 days to
                                    calibrate your eyes.
                                </li>
                                <li>
                                    <strong>Water Retention:</strong> High
                                    sodium, stress, or new exercise programs
                                    cause inflammation. Your fat might be
                                    decreasing while your water weight
                                    increases—masking your progress.
                                </li>
                                <li>
                                    <strong>Activity Overestimation:</strong>{" "}
                                    Most people think they are &quot;Moderately
                                    Active&quot; because they go to the gym for
                                    45 minutes, but they sit at a desk for the
                                    other 23 hours. Try setting your calculator
                                    to &quot;Sedentary&quot; and see if that
                                    triggers weight loss.
                                </li>
                            </ol>
                        </section>

                        <section className="cq-callout-accent mt-16">
                            <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                                <div className="flex-1">
                                    <h2 id="own-your-transformation">
Own Your Transformation
</h2>
                                    <p className="opacity-80 mb-8">
                                        Data-driven nutrition is the most
                                        powerful tool you have for changing your
                                        life. Stop guessing and start counting
                                        with the CalQuanta engine.
                                    </p>
                                    <div className="flex flex-col sm:flex-row gap-4">
                                        <Link
                                            href="/tools/calorie-calculator"
                                            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-orange-500 hover:bg-white hover:text-orange-700 text-cq-text font-black rounded-cq-lg transition-all active:scale-95"
                                        >
                                            Find My TDEE{" "}
                                            <ChevronRight className="w-5 h-5" />
                                        </Link>
                                        <Link
                                            href="/tools/body-fat-calculator"
                                            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-cq-bg hover:bg-white/20 text-cq-text font-black rounded-cq-lg transition-all active:scale-95 border border-cq-blue/15"
                                        >
                                            Track Body Fat{" "}
                                            <Scale className="w-5 h-5" />
                                        </Link>
                                    </div>
                                </div>
                                <div className="shrink-0 hidden lg:block">
                                    <div className="w-48 h-48 rounded-full border-4 border-orange-500/20 flex items-center justify-center p-6 relative">
                                        <Apple className="w-20 h-20 text-orange-700 relative z-10" />
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section className="mt-16 space-y-8 pb-10">
                            <h2 id="conclusion-the-road-to-success" className="font-sans">
Conclusion: The Road to Success
</h2>
                            <p>
                                Changing your physique requires discipline, but
                                it shouldn&apos;t feel like a mystery. By
                                understanding your TDEE and BMR, you gain the
                                ability to troubleshoot your own body. You move
                                from being a victim of your genetics to being
                                the architect of your future.
                            </p>
                            <p>
                                Ready to take the next step? Beyond nutrition,
                                your financial health is just as important for a
                                stress-free life. Explore our
                                <Link
                                    href="/tools/salary-calculator"
                                    className="text-brand font-bold hover:underline mx-1"
                                >
                                    Salary Planner
                                </Link>
                                or
                                <Link
                                    href="/tools/mortgage-calculator"
                                    className="text-brand font-bold hover:underline mx-1"
                                >
                                    Mortgage Tool
                                </Link>
                                to build a foundation as strong as your new
                                physique.
                            </p>
                            <p>
                                For more deep-dives into the science of
                                measurement, keep reading the
                                <Link
                                    href="/blog"
                                    className="text-brand font-bold hover:underline mx-1"
                                >
                                    CalQuanta Blog
                                </Link>
                                . We quantify what matters so you can focus on
                                the results.
                            </p>
                        </section>
                    </div>

                    {/* Footer / Author */}
                    
        </ArticleLayout>
    );
}
