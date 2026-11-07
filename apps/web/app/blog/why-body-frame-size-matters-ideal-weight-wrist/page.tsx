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
    Sliders,
    HelpCircle,
} from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "How to Determine Your Body Frame Size: Wrist Circumference Method",
    description:
        "Learn how to measure and calculate your body frame size using the height-to-wrist ratio. Discover how skeletal structure impacts your ideal weight targets.",
    keywords: [
        "calculate body frame size",
        "height to wrist ratio",
        "wrist circumference frame size",
        "ideal weight adjustment frame",
        "small medium large frame size",
        "skeletal mass health",
    ],
    alternates: {
        canonical: "/blog/why-body-frame-size-matters-ideal-weight-wrist",
    },
    openGraph: {
        title: "How to Determine Your Body Frame Size: Wrist Circumference Method | CalQuanta",
        description:
            "Learn how to measure and calculate your body frame size using the height-to-wrist ratio. Discover how skeletal structure impacts your ideal weight targets.",
        type: "article",
        url: "https://www.calquanta.com/blog/why-body-frame-size-matters-ideal-weight-wrist",
    },
};

export default function FrameSizeBlog() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline:
            "How to Determine Your Body Frame Size: The Science of Skeletal Structure",
        description:
            "A comprehensive guide on measuring wrist circumference, calculating the height-to-wrist ratio (r-value), and adjusting ideal body weight targets based on skeletal frame size.",
        author: {
            "@type": "Organization",
            name: "CalQuanta Health Team",
        },
        ...getArticleDates("why-body-frame-size-matters-ideal-weight-wrist"),
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": "https://www.calquanta.com/blog/why-body-frame-size-matters-ideal-weight-wrist",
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
                            <Scale className="w-4 h-4" /> Skeletal Health
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-black text-slate-900 dark:text-white mb-8 leading-tight tracking-tighter text-balance">
                            Measure Your <span className="text-emerald-500">Frame Size</span>
                        </h1>
                        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed font-medium">
                            Not all skeletons are built the same. Learn how to calculate your body frame size using the height-to-wrist ratio, and understand how it shapes your ideal body weight goals.
                        </p>
                    </header>

                    {/* Blog Content */}
                    <div className="prose prose-lg dark:prose-invert mx-auto max-w-none">
                        <section className="space-y-6">
                            <p className="lead border-l-4 border-emerald-500 pl-6 italic">
                                &quot;Your skeletal frame accounts for 10% to 15% of your total weight. Without adjusting for small or large bones, standard weight targets will always be inaccurate.&quot;
                            </p>
                            <p>
                                When people try to reach their target weight, they often hit a wall. A person with broad shoulders and thick joints might find it impossible to drop below a certain weight without starving themselves, while a naturally petite person might look and feel healthy at a weight that seems low on paper.
                            </p>
                            <p>
                                The reason for this is **body frame size**. Your skeletal frame size—the width and density of your bones—dictates how much lean mass you naturally carry. Standard medical weight formulas assume a medium frame size, but by using our online
                                <Link
                                    href="/tools/ideal-weight-calculator"
                                    className="text-brand font-bold hover:underline mx-1"
                                >
                                    Ideal Weight Calculator
                                </Link>
                                you can customize calculations using your wrist circumference. In this guide, we will explore the science of skeletal structure, teach you how to measure your frame size, and discuss its impact on your fitness goals.
                            </p>
                        </section>

                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <Award className="text-emerald-500 w-8 h-8" />
                                1. Why Skeletal Frame Matters
                            </h2>
                            <p>
                                Your body weight is composed of multiple tissues: water, muscle, organs, fat, and bone. While fat and muscle are dynamic and change with diet and training, your skeletal frame is largely determined by genetics once you reach adulthood.
                            </p>
                            <p>
                                A large-framed person has wider shoulder girdles, a broader pelvis, and thicker bone diameters. Consequently, their skeleton alone weighs significantly more than that of a small-framed person of the identical height. Furthermore, larger bones require larger muscle insertions and support systems, meaning a large-framed person naturally carries more lean body mass. 
                            </p>
                            <p>
                                If a large-framed person tries to achieve the same target weight as a small-framed peer of the same height, they may have to drop to unhealthy body fat levels, resulting in muscle degradation, fatigue, and hormonal issues.
                            </p>
                        </section>

                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <Sliders className="text-emerald-500 w-8 h-8" />
                                2. How to Measure Your Frame Size
                            </h2>
                            <p>
                                The most popular, scientifically validated way to estimate frame size at home is the **height-to-wrist ratio** (also known as the **r-value**). Because the wrist has minimal subcutaneous fat and muscle coverage, wrist circumference is a highly reliable proxy for overall bone breadth.
                            </p>

                            <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-4xl border border-slate-200 dark:border-slate-800 my-10 space-y-4">
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-850 pb-2">The Measurement Steps:</h3>
                                <ol className="list-decimal pl-6 space-y-3 text-sm">
                                    <li>Get a flexible, non-stretch fabric measuring tape.</li>
                                    <li>Find the narrowest part of your wrist, just below the bony lumps on the pinky-side (distal to the styloid processes).</li>
                                    <li>Wrap the tape snugly around the wrist. Do not compress the skin; it should rest flush.</li>
                                    <li>Record your measurement in centimeters. Then, divide your height in cm by this wrist size.</li>
                                </ol>
                                <div className="text-center font-mono font-bold text-lg text-emerald-500 pt-4">
                                    Ratio (r-value) = Height (cm) / Wrist Size (cm)
                                </div>
                            </div>
                        </section>

                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <Info className="text-emerald-500 w-8 h-8" />
                                3. Classification Thresholds
                            </h2>
                            <p>
                                Once you calculate your r-value ratio, match it against gender-specific benchmarks to determine if your frame is small, medium, or large:
                            </p>

                            <div className="grid md:grid-cols-2 gap-6 my-10">
                                {/* Men */}
                                <div className="p-8 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-3">
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                        For Men
                                    </h3>
                                    <ul className="space-y-2 text-sm">
                                        <li className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-1">
                                            <span><strong>Small Frame:</strong></span>
                                            <span className="font-mono text-emerald-600 dark:text-emerald-400">Ratio &gt; 10.4</span>
                                        </li>
                                        <li className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-1">
                                            <span><strong>Medium Frame:</strong></span>
                                            <span className="font-mono text-emerald-600 dark:text-emerald-400">Ratio 9.6 – 10.4</span>
                                        </li>
                                        <li className="flex justify-between pb-1">
                                            <span><strong>Large Frame:</strong></span>
                                            <span className="font-mono text-emerald-600 dark:text-emerald-400">Ratio &lt; 9.6</span>
                                        </li>
                                    </ul>
                                </div>

                                {/* Women */}
                                <div className="p-8 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-3">
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                        For Women
                                    </h3>
                                    <ul className="space-y-2 text-sm">
                                        <li className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-1">
                                            <span><strong>Small Frame:</strong></span>
                                            <span className="font-mono text-emerald-600 dark:text-emerald-400">Ratio &gt; 11.0</span>
                                        </li>
                                        <li className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-1">
                                            <span><strong>Medium Frame:</strong></span>
                                            <span className="font-mono text-emerald-600 dark:text-emerald-400">Ratio 10.1 – 11.0</span>
                                        </li>
                                        <li className="flex justify-between pb-1">
                                            <span><strong>Large Frame:</strong></span>
                                            <span className="font-mono text-emerald-600 dark:text-emerald-400">Ratio &lt; 10.1</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </section>

                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <HelpCircle className="text-emerald-500 w-8 h-8" />
                                4. Adjusting Your Weight Targets
                            </h2>
                            <p>
                                In clinical dietetics, standard ideal weight formulas are adjusted by **plus or minus 10%** based on frame size:
                            </p>
                            <div className="space-y-4">
                                <div className="flex gap-4 p-6 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                                    <CheckCircle className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
                                    <div>
                                        <strong className="block text-slate-900 dark:text-white">Small Frame Adjustments</strong>
                                        If the calculator classifies you as small-framed, multiply your standard ideal body weight by 0.9. This accounts for a lighter skeleton and smaller muscle cross-sections.
                                    </div>
                                </div>
                                <div className="flex gap-4 p-6 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                                    <CheckCircle className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
                                    <div>
                                        <strong className="block text-slate-900 dark:text-white">Large Frame Adjustments</strong>
                                        If classified as large-framed, multiply the result by 1.1 (adding 10%). This ensures you do not set an unnaturally low weight goal.
                                    </div>
                                </div>
                            </div>
                            <p>
                                For a detailed overview of the core mathematical formulas that dictate weight targets, read our post
                                <Link
                                    href="/blog/ultimate-guide-ideal-body-weight-formulas"
                                    className="text-brand font-bold hover:underline mx-1"
                                >
                                    The Ultimate Guide to Ideal Weight Formulas
                                </Link>
                                and see how they compare to
                                <Link
                                    href="/blog/ideal-body-weight-vs-healthy-bmi-comparison"
                                    className="text-brand font-bold hover:underline mx-1"
                                >
                                    BMI Classifications
                                </Link>.
                            </p>
                        </section>
                    </div>
                <ArticleDetails slug="why-body-frame-size-matters-ideal-weight-wrist" />
                    </article>
                
            </main>
            <Footer />
        </div>
    );
}
