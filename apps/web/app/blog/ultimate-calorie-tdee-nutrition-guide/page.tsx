import { ArticleDetails } from "@/components/tools/ArticleDetails";
import { getArticleDates } from "@/data/seo";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import {
    Activity,
    Apple,
    Calculator,
    ChevronRight,
    Flame,
    Pizza,
    Scale,
    Target,
    TrendingUp,
    Utensils,
    Zap,
} from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "The Ultimate Guide to Calorie Counting and TDEE | Master Your Nutrition",
    description:
        "Learn everything about calories, BMR, and TDEE. Discover how many calories you need to lose weight, build muscle, or maintain health with our science-backed guide.",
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
        title: "Master Your Metabolism: The Ultimate TDEE and Calorie Guide | CalQuanta",
        description:
            "Stop guessing and start quantifying. Learn the science of energy expenditure and transform your body with data-driven nutrition.",
        type: "article",
        url: "https://www.calquanta.com/blog/ultimate-calorie-tdee-nutrition-guide",
    },
};

export default function CalorieBlog() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline:
            "The Ultimate Guide to Calorie Counting and TDEE: Mastering Your Metabolism",
        description:
            "A comprehensive deep dive into calories, energy balance, TDEE, BMR, and practical strategies for weight management and performance nutrition.",
        author: {
            "@type": "Organization",
            name: "CalQuanta Nutrition Team",
        },
        ...getArticleDates("ultimate-calorie-tdee-nutrition-guide"),
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": "https://www.calquanta.com/blog/ultimate-calorie-tdee-nutrition-guide",
        },
    };

    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />
            <main className="flex-1">
                
                <article className="max-w-4xl mx-auto px-6 py-16 md:py-24">
                    {/* Hero Section */}
                    <header className="mb-12 text-center">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400 text-sm font-bold mb-6 uppercase tracking-wider">
                            <Flame className="w-4 h-4" /> Metabolic Science
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-black text-slate-900 dark:text-white mb-8 leading-tight tracking-tighter text-balance">
                            Master Your{" "}
                            <span className="text-orange-500">Metabolism</span>
                        </h1>
                        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed font-medium">
                            Nutrition isn&apos;t magic—it&apos;s math. Learn the
                            science of TDEE, BMR, and energy balance to finally
                            take control of your physical transformation.
                        </p>
                    </header>

                    {/* Blog Content */}
                    <div className="prose prose-lg dark:prose-invert mx-auto max-w-none">
                        <section className="space-y-6">
                            <p className="lead border-l-4 border-orange-500 pl-6 italic">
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
                                singular, immutable law of thermodynamics:
                                **Energy Balance.**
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
                                uses the industry-standard **Mifflin-St Jeor
                                equation** to help you identify exactly where
                                your body&apos;s energy needs sit today. In this
                                guide, we will break down the components of
                                metabolism and show you how to build a nutrition
                                plan that actually works.
                            </p>
                        </section>

                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <Zap className="text-orange-500 w-8 h-8" /> 1.
                                The Components of TDEE
                            </h2>
                            <p>
                                Total Daily Energy Expenditure (TDEE) is the sum
                                total of all the calories your body burns in a
                                24-hour period. It is comprised of four distinct
                                &quot;energy buckets&quot;:
                            </p>

                            <div className="space-y-6 my-10">
                                <div className="p-8 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl">
                                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-brand">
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

                                <div className="p-8 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl">
                                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-emerald-500">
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

                                <div className="p-8 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl">
                                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-indigo-500">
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

                                <div className="p-8 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl">
                                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-rose-500">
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
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <Calculator className="text-orange-500 w-8 h-8" />{" "}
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
                            <p className="font-mono text-sm bg-slate-100 dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 text-center">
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
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <Target className="text-orange-500 w-8 h-8" />{" "}
                                3. Defining Your Calorie Targets
                            </h2>
                            <p>
                                Depending on your goal, you will need to adjust
                                your intake relative to your maintenance TDEE.
                            </p>
                            <div className="grid md:grid-cols-3 gap-8 my-10">
                                <div className="p-8 bg-linear-to-br from-emerald-500/5 to-emerald-500/10 border border-emerald-500/20 rounded-4xl">
                                    <TrendingUp className="text-emerald-500 mb-4" />
                                    <h4 className="font-black mb-2">
                                        The Deficit (Lose Fat)
                                    </h4>
                                    <p className="text-sm opacity-80">
                                        Subtract 500 calories from your TDEE.
                                        This yields ~1 lb of weight loss per
                                        week, which is the &quot;gold
                                        standard&quot; for muscle retention.
                                    </p>
                                </div>
                                <div className="p-8 bg-linear-to-br from-brand/5 to-brand/10 border border-brand/20 rounded-4xl">
                                    <Activity className="text-brand mb-4" />
                                    <h4 className="font-black mb-2">
                                        Maintenance
                                    </h4>
                                    <p className="text-sm opacity-80">
                                        Eat exactly your TDEE. This is best for
                                        improving performance or during
                                        high-stress periods where dieting would
                                        be counter-productive.
                                    </p>
                                </div>
                                <div className="p-8 bg-linear-to-br from-indigo-500/5 to-indigo-500/10 border border-indigo-500/20 rounded-4xl">
                                    <Zap className="text-indigo-500 mb-4" />
                                    <h4 className="font-black mb-2">
                                        The Surplus (Build Muscle)
                                    </h4>
                                    <p className="text-sm opacity-80">
                                        Add 250-500 calories to your TDEE. This
                                        provides the spare energy necessary for
                                        muscular hypertrophy while minimizing
                                        fat gain.
                                    </p>
                                </div>
                            </div>
                        </section>

                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <Utensils className="text-orange-500 w-8 h-8" />{" "}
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
                                However, from a **Body Composition**
                                perspective, they couldn&apos;t be more
                                different.
                            </p>
                            <ul className="list-disc pl-6 space-y-4">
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
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <Activity className="text-orange-500 w-8 h-8" />{" "}
                                5. The Truth About &quot;Starvation Mode&quot;
                            </h2>
                            <p>
                                Many people fear that eating too little will
                                &quot;break&quot; their metabolism. While
                                &quot;Starvation Mode&quot; is largely a myth in
                                the context of healthy adults, **Adaptive
                                Thermogenesis** is very real.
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
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <Pizza className="text-orange-500 w-8 h-8" /> 6.
                                Troubleshooting Your Progress
                            </h2>
                            <p>
                                If you have been eating at a &quot;calculated
                                deficit&quot; for three weeks and the scale
                                hasn&apos;t moved, one of three things is
                                happening:
                            </p>
                            <ol className="list-decimal pl-6 space-y-4">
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

                        <section className="mt-16 bg-slate-900 text-white rounded-4xl p-10 relative overflow-hidden group border border-orange-500/20 shadow-2xl shadow-orange-500/10">
                            <div className="absolute top-0 right-0 w-full h-full bg-linear-to-br from-orange-500/5 to-transparent pointer-events-none"></div>
                            <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                                <div className="flex-1">
                                    <h2 className="text-3xl font-black mb-6">
                                        Own Your Transformation
                                    </h2>
                                    <p className="text-lg opacity-80 mb-8 leading-relaxed">
                                        Data-driven nutrition is the most
                                        powerful tool you have for changing your
                                        life. Stop guessing and start counting
                                        with the CalQuanta engine.
                                    </p>
                                    <div className="flex flex-col sm:flex-row gap-4">
                                        <Link
                                            href="/tools/calorie-calculator"
                                            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-orange-500 hover:bg-white hover:text-orange-500 text-white font-black rounded-2xl transition-all active:scale-95 shadow-xl shadow-orange-500/20"
                                        >
                                            Find My TDEE{" "}
                                            <ChevronRight className="w-5 h-5" />
                                        </Link>
                                        <Link
                                            href="/tools/body-fat-calculator"
                                            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-black rounded-2xl transition-all active:scale-95 border border-white/10"
                                        >
                                            Track Body Fat{" "}
                                            <Scale className="w-5 h-5" />
                                        </Link>
                                    </div>
                                </div>
                                <div className="shrink-0 hidden lg:block">
                                    <div className="w-48 h-48 rounded-full border-4 border-orange-500/20 flex items-center justify-center p-6 relative">
                                        <div className="absolute inset-0 bg-orange-500/5 rounded-full animate-pulse"></div>
                                        <Apple className="w-20 h-20 text-orange-500 relative z-10" />
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section className="mt-16 space-y-8 pb-10">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white font-sans">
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
                    <footer className="mt-20 pt-10 border-t border-slate-200 dark:border-slate-800">
                        <div className="flex items-center gap-6">
                            <div className="w-20 h-20 rounded-3xl bg-linear-to-br from-orange-400 to-amber-600 flex items-center justify-center text-white shadow-lg shadow-orange-500/20">
                                <Utensils className="w-10 h-10" />
                            </div>
                            <div>
                                <h4 className="font-black text-slate-900 dark:text-white text-lg">
                                    Written by CalQuanta Nutrition Team
                                </h4>
                                <p className="text-slate-500 max-w-md">
                                    Specializing in evidence-based nutritional
                                    analysis and performance-focused metabolic
                                    tracking.
                                </p>
                            </div>
                        </div>
                    </footer>
                <ArticleDetails slug="ultimate-calorie-tdee-nutrition-guide" />
                    </article>
                
            </main>
            <Footer />
        </div>
    );
}
