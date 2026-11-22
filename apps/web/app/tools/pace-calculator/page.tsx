import Link from "next/link";
import { PaceCalculator } from "@/components/calculators/PaceCalculator";
import { ContentBlock, SimpleTable, ToolPageShell, toolMetadata } from "@/components/tools/ToolPageShell";

const path = "/tools/pace-calculator";
export const metadata = toolMetadata(path);

function fmt(seconds: number) {
    const s = Math.round(seconds);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    return `${h}:${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

const PACE_ROWS = [4, 4.5, 5, 5.5, 6, 6.5, 7].map((minPerKm) => {
    const sec = minPerKm * 60;
    const perMile = Math.round(sec * 1.609344);
    return [
        `${Math.floor(minPerKm)}:${minPerKm % 1 ? "30" : "00"} /km (${Math.floor(perMile / 60)}:${String(perMile % 60).padStart(2, "0")} /mi)`,
        fmt(5 * sec),
        fmt(10 * sec),
        fmt(21.0975 * sec),
        fmt(42.195 * sec),
    ];
});

export default function Page() {
    return (
        <ToolPageShell
            path={path}
            title="Pace Calculator"
            tool={<PaceCalculator />}
            faqs={[
                {
                    question: "How do I calculate running pace?",
                    answer: "Divide your total time by the distance. Running 10 km in 55 minutes is 55 ÷ 10 = 5.5 minutes per km, or 5:30 per km. That equals about 8:51 per mile.",
                },
                {
                    question: "How do I convert pace per km to pace per mile?",
                    answer: "Multiply the pace per kilometer by 1.609. A 5:00 /km pace is 5 × 1.609 = 8.05 minutes, about 8:03 per mile. To go the other way, divide pace per mile by 1.609.",
                },
                {
                    question: "How long is a marathon and a half marathon?",
                    answer: "A marathon is 42.195 km (26.2 miles) and a half marathon is 21.0975 km (13.1 miles). A 5K is 3.1 miles and a 10K is 6.2 miles.",
                },
                {
                    question: "Are the race predictions accurate?",
                    answer: "They assume you hold the same pace for the whole distance. Most runners slow down over longer races, so treat marathon predictions from a short-race pace as optimistic.",
                },
            ]}
        >
            <ContentBlock heading="Race finish times by pace">
                <SimpleTable headers={["Pace", "5K", "10K", "Half marathon", "Marathon"]} rows={PACE_ROWS} />
                <p>
                    Track calories burned on your runs with the <Link className="text-brand underline" href="/tools/calorie-calculator">Calorie Calculator</Link>, or solve general speed, distance and time problems with the <Link className="text-brand underline" href="/tools/speed-calculator">Speed Calculator</Link>.
                </p>
            </ContentBlock>
        </ToolPageShell>
    );
}
