import { SOCIAL_IMAGE } from "@/data/seo";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import {
    CheckCircle,
} from "@/components/content-icons";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "How to Find Your Body Frame Size (Wrist Method)",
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
        images: [SOCIAL_IMAGE],
        title: "How to Determine Your Body Frame Size: Wrist Circumference Method | CalQuanta",
        description:
            "Learn how to measure and calculate your body frame size using the height-to-wrist ratio. Discover how skeletal structure impacts your ideal weight targets.",
        type: "article",
        url: "https://www.calquanta.com/blog/why-body-frame-size-matters-ideal-weight-wrist",
    },
};

const TOC = [
    {
        id: "why-skeletal-frame-matters",
        label: "1. Why Skeletal Frame Matters"
    },
    {
        id: "how-to-measure-your-frame-size",
        label: "2. How to Measure Your Frame Size"
    },
    {
        id: "classification-thresholds",
        label: "3. Classification Thresholds"
    },
    {
        id: "adjusting-your-weight-targets",
        label: "4. Adjusting Your Weight Targets"
    }
];

export default function FrameSizeBlog() {

    return (
        <ArticleLayout slug="why-body-frame-size-matters-ideal-weight-wrist" title="Measure Your Frame Size" intro="Not all skeletons are built the same. Learn how to calculate your body frame size using the height-to-wrist ratio, and understand how it shapes your ideal body weight goals." toc={TOC}>

                    {/* Blog Content */}
                    <div className="-lg">
                        <section className="space-y-6">
                            <p className="lead border-l-4 border-emerald-500 italic">
                                &quot;Your skeletal frame accounts for 10% to 15% of your total weight. Without adjusting for small or large bones, standard weight targets will always be inaccurate.&quot;
                            </p>
                            <p>
                                When people try to reach their target weight, they often hit a wall. A person with broad shoulders and thick joints might find it impossible to drop below a certain weight without starving themselves, while a naturally petite person might look and feel healthy at a weight that seems low on paper.
                            </p>
                            <p>
                                The reason for this is <strong>body frame size</strong>. Your skeletal frame size—the width and density of your bones—dictates how much lean mass you naturally carry. Standard medical weight formulas assume a medium frame size, but by using our online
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
                            <h2 id="why-skeletal-frame-matters">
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
                            <h2 id="how-to-measure-your-frame-size">
2. How to Measure Your Frame Size
</h2>
                            <p>
                                The most popular, scientifically validated way to estimate frame size at home is the <strong>height-to-wrist ratio</strong> (also known as the <strong>r-value</strong>). Because the wrist has minimal subcutaneous fat and muscle coverage, wrist circumference is a highly reliable proxy for overall bone breadth.
                            </p>

                            <div className="cq-callout my-10 space-y-4">
                                <h3 className="border-b border-cq-border pb-2">The Measurement Steps:</h3>
                                <ol>
                                    <li>Get a flexible, non-stretch fabric measuring tape.</li>
                                    <li>Find the narrowest part of your wrist, just below the bony lumps on the pinky-side (distal to the styloid processes).</li>
                                    <li>Wrap the tape snugly around the wrist. Do not compress the skin; it should rest flush.</li>
                                    <li>Record your measurement in centimeters. Then, divide your height in cm by this wrist size.</li>
                                </ol>
                                <div className="text-center font-mono font-bold text-lg text-emerald-700 pt-4">
                                    Ratio (r-value) = Height (cm) / Wrist Size (cm)
                                </div>
                            </div>
                        </section>

                        <section className="mt-16 space-y-8">
                            <h2 id="classification-thresholds">
3. Classification Thresholds
</h2>
                            <p>
                                Once you calculate your r-value ratio, match it against gender-specific benchmarks to determine if your frame is small, medium, or large:
                            </p>

                            <div className="grid md:grid-cols-2 gap-6 my-10">
                                {/* Men */}
                                <div className="cq-callout space-y-3">
                                    <h3 className="flex items-center gap-2">
                                        For Men
                                    </h3>
                                    <ul>
                                        <li className="flex justify-between border-b border-cq-border pb-1">
                                            <span><strong>Small Frame:</strong></span>
                                            <span className="font-mono text-emerald-700">Ratio &gt; 10.4</span>
                                        </li>
                                        <li className="flex justify-between border-b border-cq-border pb-1">
                                            <span><strong>Medium Frame:</strong></span>
                                            <span className="font-mono text-emerald-700">Ratio 9.6 – 10.4</span>
                                        </li>
                                        <li className="flex justify-between pb-1">
                                            <span><strong>Large Frame:</strong></span>
                                            <span className="font-mono text-emerald-700">Ratio &lt; 9.6</span>
                                        </li>
                                    </ul>
                                </div>

                                {/* Women */}
                                <div className="cq-callout space-y-3">
                                    <h3 className="flex items-center gap-2">
                                        For Women
                                    </h3>
                                    <ul>
                                        <li className="flex justify-between border-b border-cq-border pb-1">
                                            <span><strong>Small Frame:</strong></span>
                                            <span className="font-mono text-emerald-700">Ratio &gt; 11.0</span>
                                        </li>
                                        <li className="flex justify-between border-b border-cq-border pb-1">
                                            <span><strong>Medium Frame:</strong></span>
                                            <span className="font-mono text-emerald-700">Ratio 10.1 – 11.0</span>
                                        </li>
                                        <li className="flex justify-between pb-1">
                                            <span><strong>Large Frame:</strong></span>
                                            <span className="font-mono text-emerald-700">Ratio &lt; 10.1</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </section>

                        <section className="mt-16 space-y-8">
                            <h2 id="adjusting-your-weight-targets">
4. Adjusting Your Weight Targets
</h2>
                            <p>
                                In clinical dietetics, standard ideal weight formulas are adjusted by <strong>plus or minus 10%</strong> based on frame size:
                            </p>
                            <div className="space-y-4">
                                <div className="cq-callout flex gap-4">
                                    <CheckCircle className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                                    <div>
                                        <strong className="block text-cq-text">Small Frame Adjustments</strong>{" "}
                                        If the calculator classifies you as small-framed, multiply your standard ideal body weight by 0.9. This accounts for a lighter skeleton and smaller muscle cross-sections.
                                    </div>
                                </div>
                                <div className="cq-callout flex gap-4">
                                    <CheckCircle className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                                    <div>
                                        <strong className="block text-cq-text">Large Frame Adjustments</strong>{" "}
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
        </ArticleLayout>
    );
}
