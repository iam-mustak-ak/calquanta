export function SpeedCalculatorContent() {
    return (
        <div className="cq-content">
            <section className="space-y-6">
                <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                    Speed, Distance, & Time: The Fundamentals of Motion
                </h2>
                <div className="prose dark:prose-invert max-w-none font-medium leading-relaxed">
                    <p>
                        Whether you&apos;re planning a road trip, tracking a
                        sprint, or calculating the velocity of an object in
                        freefall, the relationship between <strong>speed, distance
                        and time</strong> is fundamental to understanding movement.
                        This calculator simplifies these physics principles into
                        a powerful, easy-to-use tool that handles all common
                        unit conversions automatically.
                    </p>
                    <p>
                        In physics, speed is defined as the rate at which an
                        object covers distance. Our tool allows you to solve for
                        any part of the equation: <code>v = d / t</code>. By simply
                        choosing what you want to find, you can determine how
                        long a journey will take, how far you can travel at a
                        specific pace, or how fast you were moving over a known
                        distance.
                    </p>
                </div>
            </section>

            <section className="space-y-4">
                <h2 className="cq-heading">Worked example: speed, distance and time</h2>
                <p>
                    A drive of 150 miles takes 2 hours 30 minutes. Average speed is distance ÷ time: 150 ÷ 2.5 = <strong>60 mph</strong> (about 96.6 km/h).
                    At that speed, a 210-mile trip takes 210 ÷ 60 = <strong>3.5 hours</strong> (3 hours 30 minutes), and 45 minutes of driving covers
                    60 × 0.75 = <strong>45 miles</strong>.
                </p>
                <p>
                    For runners, the <a className="text-brand underline" href="/tools/pace-calculator">Pace Calculator</a> shows the same math as minutes per mile or kilometer. Read the{" "}
                    <a className="text-brand underline" href="/blog/ultimate-speed-distance-time-guide">speed, distance and time guide</a> for unit conversions and more examples.
                </p>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                    Key Concepts & Definitions
                </h2>
                <div className="grid md:grid-cols-2 gap-6 mt-6">
                    <div className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl">
                        <h3 className="text-lg font-black text-slate-900 dark:text-white mb-3">
                            Average vs. Instantaneous
                        </h3>
                        <p className="text-sm leading-relaxed">
                            This calculator determines **Average Speed**, which
                            is the total distance divided by total time. It does
                            not account for changes in velocity (acceleration)
                            or stops along the way.
                        </p>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl">
                        <h3 className="text-lg font-black text-slate-900 dark:text-white mb-3">
                            Units & Conversions
                        </h3>
                        <p className="text-sm leading-relaxed">
                            We support Metric (km/h, m/s), Imperial (mph, ft/s),
                            and even Nautical (knots) units. A **knot** is one
                            nautical mile per hour, specifically 1,852 meters
                            per hour.
                        </p>
                    </div>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                    Frequently Asked Questions
                </h2>
                <div className="content-faq w-full">
                    <details className="content-faq-item">
                        <summary className="content-faq-question font-bold text-left">
                            What is the difference between Speed and Velocity?
                        </summary>
                        <div className="content-faq-answer text-slate-600 dark:text-slate-400 font-medium">
                            Speed is a **scalar** quantity—it only has magnitude
                            (how fast). Velocity is a **vector** quantity, which
                            means it includes both speed and a specific
                            direction. If you are driving in a circle, your
                            speed might be constant, but your velocity is
                            constantly changing because your direction is
                            changing.
                        </div>
                    </details>
                    <details className="content-faq-item">
                        <summary className="content-faq-question font-bold text-left">
                            Which unit should I use for scientific calculations?
                        </summary>
                        <div className="content-faq-answer text-slate-600 dark:text-slate-400 font-medium">
                            For most scientific and engineering purposes,
                            **Meters per Second (m/s)** is the standard SI unit.
                            For automotive contexts, km/h or mph is more common,
                            while maritime and aviation contexts predominantly
                            use **Knots**.
                        </div>
                    </details>
                    <details className="content-faq-item">
                        <summary className="content-faq-question font-bold text-left">
                            How do I calculate speed with multiple stops?
                        </summary>
                        <div className="content-faq-answer text-slate-600 dark:text-slate-400 font-medium">
                            To find your average speed including stops, use the
                            **Total Time spent** (including stop time) and the
                            **Total Distance traveled**. Note that your
                            &quot;moving speed&quot; will be higher than your
                            &quot;average speed&quot; if there were any idling
                            periods.
                        </div>
                    </details>
                    <details className="content-faq-item">
                        <summary className="content-faq-question font-bold text-left">
                            Is a Knot faster than a Mile per Hour?
                        </summary>
                        <div className="content-faq-answer text-slate-600 dark:text-slate-400 font-medium">
                            Yes. One knot is equivalent to approximately **1.15
                            miles per hour**. This is because a nautical mile is
                            based on the Earth&apos;s circumference and is
                            longer than a standard statute mile.
                        </div>
                    </details>
                </div>
            </section>
        </div>
    );
}
