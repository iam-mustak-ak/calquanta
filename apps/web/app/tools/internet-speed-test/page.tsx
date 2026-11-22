import Link from "next/link";
import { InternetSpeedTest } from "@/components/calculators/InternetSpeedTest";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { generateToolPageJsonLd, getBaseSeoTags } from "@/data/seo";
import { toolsData } from "@/data/tools";

const path = "/tools/internet-speed-test";
const tool = toolsData.find((entry) => entry.href === path);
export const metadata = getBaseSeoTags(tool);

const SPEED_GUIDE = [
    { use: "Email, browsing and music", download: "5–10 Mbps", upload: "1 Mbps" },
    { use: "HD video streaming (1080p)", download: "5–10 Mbps per stream", upload: "1 Mbps" },
    { use: "4K video streaming", download: "25 Mbps per stream", upload: "1 Mbps" },
    { use: "HD video calls", download: "3–5 Mbps", upload: "3 Mbps" },
    { use: "Online gaming", download: "10–25 Mbps", upload: "3–5 Mbps, ping under 50 ms" },
    { use: "Home with several users", download: "100+ Mbps", upload: "10–20 Mbps" },
];

const FAQS = [
    {
        question: "What is a good internet speed?",
        answer:
            "For one or two people, 25–100 Mbps download handles HD streaming, video calls and browsing. Busy households with 4K streaming, gaming and large downloads benefit from 200 Mbps or more. Upload of 10 Mbps or more makes video calls and cloud backups smoother.",
    },
    {
        question: "What is the difference between Mbps and MB/s?",
        answer:
            "Internet speed is measured in megabits per second (Mbps). File sizes are usually shown in megabytes (MB). One byte is eight bits, so a 100 Mbps connection downloads at most about 12.5 MB per second.",
    },
    {
        question: "What are ping and jitter?",
        answer:
            "Ping, or latency, is the time a small message takes to reach the test server and come back, in milliseconds. Jitter is how much that time varies between measurements. Low ping and jitter matter more than raw speed for gaming and video calls.",
    },
    {
        question: "Why is my result slower than the speed my provider advertises?",
        answer:
            "Wi-Fi distance and interference, other devices using the connection, an older router or network card, VPNs and busy evening hours all reduce measured speed. For the most accurate result, use a wired Ethernet connection and pause other downloads and streams.",
    },
    {
        question: "What does latency while downloading mean?",
        answer:
            "It is your ping measured while the connection is busy. A large jump from your idle ping points to bufferbloat, which makes calls and games lag whenever someone else in your home uploads or downloads.",
    },
];

export default function InternetSpeedTestPage() {
    return (
        <div className="cq-page">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateToolPageJsonLd(tool)) }} />
            <Header />
            <main className="flex-1">
                <ToolBreadcrumbs path={path} title="Internet Speed Test" />
                <InternetSpeedTest />

                <section className="cq-content">
                    <div className="space-y-4">
                        <h2 className="cq-heading">How this internet speed test works</h2>
                        <p>
                            The test first sends small requests to measure ping and jitter. It then downloads and uploads data in growing sizes until each request takes about a second, and reports a high-percentile speed from those samples. This lets slow connections finish quickly while fast fiber connections still get a large enough sample.
                        </p>
                        <p>
                            The test also measures latency while your connection is busy. A big rise over your idle ping is a sign of bufferbloat, a common cause of lag on calls and games.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="cq-heading">How much speed do you need?</h2>
                        <p>These are common guidelines. Add up what everyone in your home does at the same time.</p>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead>
                                    <tr className="border-b border-slate-200 dark:border-slate-800">
                                        <th scope="col" className="py-2 pr-4 font-semibold">Activity</th>
                                        <th scope="col" className="py-2 pr-4 font-semibold">Download</th>
                                        <th scope="col" className="py-2 font-semibold">Upload</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {SPEED_GUIDE.map((row) => (
                                        <tr key={row.use} className="border-b border-slate-100 dark:border-slate-900">
                                            <td className="py-2 pr-4">{row.use}</td>
                                            <td className="py-2 pr-4">{row.download}</td>
                                            <td className="py-2">{row.upload}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h2 className="cq-heading">Tips for an accurate result</h2>
                        <ul className="list-disc space-y-2 pl-6">
                            <li>Connect with an Ethernet cable, or sit close to your Wi-Fi router.</li>
                            <li>Pause downloads, streaming and cloud backups on every device.</li>
                            <li>Turn off your VPN unless you want to test speed through it.</li>
                            <li>Run the test two or three times, at different times of day.</li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h2 className="cq-heading">Internet speed test FAQ</h2>
                        <div className="space-y-3">
                            {FAQS.map((faq) => (
                                <details key={faq.question} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                                    <summary className="cursor-pointer font-semibold text-slate-900 dark:text-white">{faq.question}</summary>
                                    <p className="mt-2">{faq.answer}</p>
                                </details>
                            ))}
                        </div>
                        <p>
                            Know your speed? Use the <Link className="text-brand underline" href="/tools/bandwidth-calculator">Bandwidth Calculator</Link> to estimate how long a file will take to download, or read <Link className="text-brand underline" href="/blog/mbps-vs-mb-per-second-download-time">Mbps vs MB per second</Link>.
                        </p>
                    </div>
                </section>

                <RelatedTools currentPath={path} />
            </main>
            <Footer />
        </div>
    );
}
