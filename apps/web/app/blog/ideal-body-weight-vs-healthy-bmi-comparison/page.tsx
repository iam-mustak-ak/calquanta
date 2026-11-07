import { ArticleDetails } from "@/components/tools/ArticleDetails";
import { getArticleDates } from "@/data/seo";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import {
    Activity,
    Award,
    Scale,
    Info,
    CheckCircle,
    Compass,
    AlertTriangle,
} from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Ideal Body Weight vs. BMI: Which Health Metric Actually Matters?",
    description:
        "Understand the differences between Ideal Body Weight (IBW) and Body Mass Index (BMI). Learn which metric is better for tracking your fitness progress and health.",
    keywords: [
        "ideal body weight vs bmi",
        "bmi weight categories",
        "body mass index chart",
        "calculate ideal weight vs bmi",
        "health weight metrics",
        "body composition tracker",
    ],
    alternates: {
        canonical: "/blog/ideal-body-weight-vs-healthy-bmi-comparison",
    },
    openGraph: {
        title: "Ideal Body Weight vs. BMI: Which Health Metric Actually Matters? | CalQuanta",
        description:
            "Understand the differences between Ideal Body Weight (IBW) and Body Mass Index (BMI). Learn which metric is better for tracking your fitness progress and health.",
        type: "article",
        url: "https://www.calquanta.com/blog/ideal-body-weight-vs-healthy-bmi-comparison",
    },
};

export default function IdealWeightVsBmiBlog() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline:
            "Ideal Body Weight vs. BMI: Which Health Metric Actually Matters?",
        description:
            "A detailed comparison of Body Mass Index (BMI) and Ideal Body Weight (IBW), analyzing their formulas, historical context, key limitations, and when to use each.",
        author: {
            "@type": "Organization",
            name: "CalQuanta Health Team",
        },
        ...getArticleDates("ideal-body-weight-vs-healthy-bmi-comparison"),
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": "https://www.calquanta.com/blog/ideal-body-weight-vs-healthy-bmi-comparison",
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
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-sm font-bold mb-6 uppercase tracking-wider">
                            <Activity className="w-4 h-4" /> Metric Comparison
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-black text-slate-900 dark:text-white mb-8 leading-tight tracking-tighter text-balance">
                            Ideal Weight <span className="text-emerald-500">vs. BMI</span>
                        </h1>
                        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed font-medium">
                            Are you tracking the right weight number? Discover the fundamental differences between Ideal Body Weight (IBW) formulas and the Body Mass Index (BMI), and learn how to use both to evaluate your physical health.
                        </p>
                    </header>

                    {/* Blog Content */}
                    <div className="prose prose-lg dark:prose-invert mx-auto max-w-none">
                        <section className="space-y-6">
                            <p className="lead border-l-4 border-emerald-500 pl-6 italic">
                                &quot;BMI estimates if your overall mass is appropriate for your height, while Ideal Body Weight tells you what your healthy weight ought to be. Together, they outline your optimal body composition.&quot;
                            </p>
                            <p>
                                If you are starting a health or fitness transformation, tracking your progress is vital. Two metrics dominate the conversation: **Body Mass Index (BMI)** and **Ideal Body Weight (IBW)**. However, many people get confused about how these metrics differ, and why their targets do not always align.
                            </p>
                            <p>
                                While BMI categorizes you on a population scale (e.g. Underweight, Normal, Overweight), IBW formulas attempt to give you a specific, healthy weight target based on your sex and height. By running both on the
                                <Link
                                    href="/tools/ideal-weight-calculator"
                                    className="text-brand font-bold hover:underline mx-1"
                                >
                                    Ideal Weight Calculator
                                </Link>
                                and the
                                <Link
                                    href="/tools/bmi-calculator"
                                    className="text-brand font-bold hover:underline mx-1"
                                >
                                    BMI Calculator
                                </Link>,
                                you get a complete weight profile. In this guide, we will compare these metrics, outline their limitations, and explain which one you should focus on.
                            </p>
                        </section>

                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <Award className="text-emerald-500 w-8 h-8" />
                                1. The Definitions: How They Work
                            </h2>
                            
                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-6">Body Mass Index (BMI)</h3>
                            <p>
                                Created by Belgian statistician Adolphe Quetelet in the 1830s, BMI is a direct mathematical comparison between height and weight. The formula is simple: your weight in kilograms divided by the square of your height in meters. It divides populations into four broad categories:
                            </p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li><strong>Underweight:</strong> BMI below 18.5</li>
                                <li><strong>Normal Weight:</strong> BMI of 18.5 to 24.9</li>
                                <li><strong>Overweight:</strong> BMI of 25.0 to 29.9</li>
                                <li><strong>Obese:</strong> BMI of 30.0 and above</li>
                            </ul>
                            <p>
                                For a comprehensive overview of how BMI categories affect health, read our article
                                <Link
                                    href="/blog/understanding-bmi-health-metrics-guide"
                                    className="text-brand font-bold hover:underline mx-1"
                                >
                                    Beyond the Scale: The BMI Guide
                                </Link>.
                            </p>

                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-6">Ideal Body Weight (IBW)</h3>
                            <p>
                                In contrast, Ideal Body Weight formulas (like the Devine or Robinson equations) do not calculate a ratio. Instead, they output a single recommended weight in kilograms or pounds. They assume that a healthy person at 5 feet tall has a certain base weight (e.g. 50 kg for men, 45.5 kg for women) and add a fixed increment (usually 2.3 kg) for each inch above 5 feet. For more details on the math, view our guide on
                                <Link
                                    href="/blog/ultimate-guide-ideal-body-weight-formulas"
                                    className="text-brand font-bold hover:underline mx-1"
                                >
                                    Ideal Body Weight Formulas
                                </Link>.
                            </p>
                        </section>

                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <Compass className="text-emerald-500 w-8 h-8" />
                                2. Head-to-Head: Key Differences
                            </h2>
                            <p>
                                To understand how to apply these weight metrics to your life, look at how they differ in three key areas:
                            </p>

                            <div className="overflow-x-auto my-8 border border-slate-200 dark:border-slate-800 rounded-2xl">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-sm font-bold border-b border-slate-200 dark:border-slate-800">
                                            <th className="p-4">Feature</th>
                                            <th className="p-4">BMI</th>
                                            <th className="p-4">Ideal Body Weight (IBW)</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-sm divide-y divide-slate-100 dark:divide-slate-850">
                                        <tr>
                                            <td className="p-4 font-bold">Calculation Type</td>
                                            <td className="p-4">Ratio (Weight / Height²)</td>
                                            <td className="p-4">Linear Equation (Sex + Height)</td>
                                        </tr>
                                        <tr>
                                            <td className="p-4 font-bold">Primary Output</td>
                                            <td className="p-4">A single index score (e.g. 23.4)</td>
                                            <td className="p-4">A target weight (e.g. 154 lbs)</td>
                                        </tr>
                                        <tr>
                                            <td className="p-4 font-bold">Accounts for Sex?</td>
                                            <td className="p-4">No (Same formula for men and women)</td>
                                            <td className="p-4">Yes (Distinct gender coefficients)</td>
                                        </tr>
                                        <tr>
                                            <td className="p-4 font-bold">Accounts for Skeletal Frame?</td>
                                            <td className="p-4">No</td>
                                            <td className="p-4">Yes (Can adjust for frame size)</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <AlertTriangle className="text-emerald-500 w-8 h-8" />
                                3. Limitations of Both Metrics
                            </h2>
                            <p>
                                Neither BMI nor IBW is a perfect health tool. Both suffer from the same major clinical blind spot: <strong>body composition</strong>.
                            </p>
                            <p>
                                If a person is highly muscular (with high muscle density and low body fat), both BMI and IBW will classify them as overweight or heavier than ideal. Conversely, a sedentary person with low muscle mass and high body fat percentage (&quot;skinny fat&quot;) might score perfectly on both calculators while carrying elevated risks for type 2 diabetes and heart disease.
                            </p>
                            <p>
                                Additionally, while BMI is valid for all heights, IBW formulas lose mathematical accuracy for individuals under 5 feet tall, where the linear reductions can output unrealistically low targets.
                            </p>
                        </section>

                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <CheckCircle className="text-emerald-500 w-8 h-8" />
                                4. Which Metric Should You Use?
                            </h2>
                            <p>
                                The answer depends on your immediate health and fitness goals:
                            </p>
                            <ul className="list-disc pl-6 space-y-4">
                                <li>
                                    <strong>Use BMI as a Health Screening:</strong> If you want to check if you carry elevated risks for chronic illnesses like hypertension or diabetes, BMI is a validated screening standard.
                                </li>
                                <li>
                                    <strong>Use IBW to Set Weight Targets:</strong> If you are planning a weight loss or gain phase, IBW formulas provide a specific target. By using the average of the formulas, you get a solid reference weight.
                                </li>
                                <li>
                                    <strong>Use Body Fat Percentage for Physique Goals:</strong> If you are strength training or bodybuilding, track your body composition directly using a
                                    <Link
                                        href="/tools/body-fat-calculator"
                                        className="text-brand font-bold hover:underline mx-1"
                                    >
                                        Body Fat Calculator
                                    </Link>
                                    instead of scale weight alone.
                                </li>
                            </ul>
                        </section>
                    </div>
                <ArticleDetails slug="ideal-body-weight-vs-healthy-bmi-comparison" />
                    </article>
                
            </main>
            <Footer />
        </div>
    );
}
