import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@workspace/ui/components/accordion";

export function SpeedCalculatorContent() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
            <section className="space-y-6">
                <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                    Speed, Distance, & Time: The Fundamentals of Motion
                </h2>
                <div className="prose dark:prose-invert max-w-none font-medium leading-relaxed">
                    <p>
                        Whether you&apos;re planning a road trip, tracking a
                        sprint, or calculating the velocity of an object in
                        freefall, the relationship between **Speed, Distance,
                        and Time** is fundamental to understanding movement.
                        This calculator simplifies these physics principles into
                        a powerful, easy-to-use tool that handles all common
                        unit conversions automatically.
                    </p>
                    <p>
                        In physics, speed is defined as the rate at which an
                        object covers distance. Our tool allows you to solve for
                        any part of the equation: `v = d / t`. By simply
                        choosing what you want to find, you can determine how
                        long a journey will take, how far you can travel at a
                        specific pace, or how fast you were moving over a known
                        distance.
                    </p>
                </div>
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
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="font-bold text-left">
                            What is the difference between Speed and Velocity?
                        </AccordionTrigger>
                        <AccordionContent className="text-slate-600 dark:text-slate-400 font-medium">
                            Speed is a **scalar** quantity—it only has magnitude
                            (how fast). Velocity is a **vector** quantity, which
                            means it includes both speed and a specific
                            direction. If you are driving in a circle, your
                            speed might be constant, but your velocity is
                            constantly changing because your direction is
                            changing.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="font-bold text-left">
                            Which unit should I use for scientific calculations?
                        </AccordionTrigger>
                        <AccordionContent className="text-slate-600 dark:text-slate-400 font-medium">
                            For most scientific and engineering purposes,
                            **Meters per Second (m/s)** is the standard SI unit.
                            For automotive contexts, km/h or mph is more common,
                            while maritime and aviation contexts predominantly
                            use **Knots**.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="font-bold text-left">
                            How do I calculate speed with multiple stops?
                        </AccordionTrigger>
                        <AccordionContent className="text-slate-600 dark:text-slate-400 font-medium">
                            To find your average speed including stops, use the
                            **Total Time spent** (including stop time) and the
                            **Total Distance traveled**. Note that your
                            &quot;moving speed&quot; will be higher than your
                            &quot;average speed&quot; if there were any idling
                            periods.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                        <AccordionTrigger className="font-bold text-left">
                            Is a Knot faster than a Mile per Hour?
                        </AccordionTrigger>
                        <AccordionContent className="text-slate-600 dark:text-slate-400 font-medium">
                            Yes. One knot is equivalent to approximately **1.15
                            miles per hour**. This is because a nautical mile is
                            based on the Earth&apos;s circumference and is
                            longer than a standard statute mile.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>
        </div>
    );
}
