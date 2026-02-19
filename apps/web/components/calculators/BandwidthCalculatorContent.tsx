import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@workspace/ui/components/accordion";

export function BandwidthCalculatorContent() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
            <section className="space-y-6">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                    Understanding Internet Speed & Bandwidth
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        In the digital age, understanding bandwidth is crucial
                        for everything from streaming movies to working
                        remotely. Bandwidth refers to the maximum amount of data
                        that can be transmitted over an internet connection in a
                        given amount of time. It&apos;s often confused with
                        speed, but bandwidth is more like the width of a
                        pipe—the wider the pipe (higher bandwidth), the more
                        water (data) can flow through at once.
                    </p>
                    <p>
                        Our **Bandwidth Calculator** helps you translate
                        confusing technical terms into practical information.
                        Whether you&apos;re trying to figure out how long a 50GB
                        game will take to download or verifying if your internet
                        plan is delivering the speeds you pay for, this tool
                        provides instant answers.
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Bits vs. Bytes: The Common Confusion
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        One of the most common sources of confusion in computing
                        is the difference between **bits** and **bytes**.
                        Internet Service Providers (ISPs) advertise speeds in
                        **Megabits per second (Mbps)** or **Gigabits per second
                        (Gbps)**. However, file sizes on your computer are
                        measured in **Megabytes (MB)** or **Gigabytes (GB)**.
                    </p>
                    <div className="bg-yellow-50 dark:bg-yellow-900/10 p-4 border-l-4 border-yellow-400 rounded-r-lg">
                        <p className="font-bold text-yellow-800 dark:text-yellow-200">
                            The Golden Rule: There are 8 bits in 1 byte.
                        </p>
                    </div>
                    <p>
                        This means if you have a 100 Mbps internet connection,
                        you are downloading at 12.5 MB/s (100 divided by 8). A
                        100 MB file will take 8 seconds to download, not 1
                        second. Our calculator handles this conversion
                        automatically so you don&apos;t have to do the math.
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Common Internet Speeds
                </h2>
                <div className="grid md:grid-cols-3 gap-6">
                    <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
                        <h3 className="font-bold text-slate-900 dark:text-white mb-2">
                            Basic (10-25 Mbps)
                        </h3>
                        <p className="text-sm">
                            Good for browsing, email, and streaming SD video on
                            one device. Struggling with HD or multiple users.
                        </p>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
                        <h3 className="font-bold text-brand mb-2">
                            Average (50-100 Mbps)
                        </h3>
                        <p className="text-sm">
                            Standard for most households. Supports HD streaming
                            on multiple devices and moderate downloading.
                        </p>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
                        <h3 className="font-bold text-purple-600 dark:text-purple-400 mb-2">
                            Fast (500 Mbps - 1 Gbps)
                        </h3>
                        <p className="text-sm">
                            Fiber speeds. Ideal for 4K streaming, large file
                            downloads, gaming, and smart homes with many
                            devices.
                        </p>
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
                            Why is my download speed slower than advertised?
                        </AccordionTrigger>
                        <AccordionContent>
                            Several factors affect speed: Wi-Fi signal strength,
                            network congestion (peak hours), router capability,
                            and the server you are downloading from. Just
                            because you have a 1 Gbps connection doesn&apos;t
                            mean the server can send data that fast.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>
                            What is a good speed for gaming?
                        </AccordionTrigger>
                        <AccordionContent>
                            For online gaming, latency (ping) is more important
                            than raw download speed. A connection of 15-20 Mbps
                            is usually sufficient for gaming itself, but higher
                            speeds help if others are using the network
                            simultaneously. Aim for a ping under 50ms.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger>
                            Is Mbps the same as MBps?
                        </AccordionTrigger>
                        <AccordionContent>
                            No! The capitalization matters. **Mbps** stands for
                            Megabits per second (internet speed), while **MBps**
                            stands for Megabytes per second (file transfer
                            rate). There are 8 bits in a byte, so 8 Mbps = 1
                            MBps.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                        <AccordionTrigger>
                            How much data does 4K streaming use?
                        </AccordionTrigger>
                        <AccordionContent>
                            Streaming 4K (UHD) video on platforms like Netflix
                            or YouTube typically consumes about 7 GB to 10 GB of
                            data per hour. You need a stable connection of at
                            least 25 Mbps for smooth playback.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>
        </div>
    );
}
