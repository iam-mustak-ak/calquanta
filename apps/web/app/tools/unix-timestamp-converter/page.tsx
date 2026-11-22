import Link from "next/link";
import { UnixTimestampConverter } from "@/components/calculators/UnixTimestampConverter";
import { ContentBlock, SimpleTable, ToolPageShell, toolMetadata } from "@/components/tools/ToolPageShell";

const path = "/tools/unix-timestamp-converter";
export const metadata = toolMetadata(path);

export default function Page() {
    return (
        <ToolPageShell
            path={path}
            title="Unix Timestamp Converter"
            tool={<UnixTimestampConverter />}
            faqs={[
                {
                    question: "What is a Unix timestamp?",
                    answer: "A Unix timestamp, or epoch time, is the number of seconds since 00:00:00 UTC on January 1, 1970, not counting leap seconds. It is the same everywhere in the world, so it is widely used to store and compare times.",
                },
                {
                    question: "Is my timestamp in seconds or milliseconds?",
                    answer: "Current timestamps in seconds have 10 digits, such as 1767225600. Milliseconds have 13 digits, as returned by JavaScript's Date.now(). The converter detects the unit from the size of the number.",
                },
                {
                    question: "What is the Year 2038 problem?",
                    answer: "Systems that store Unix time as a signed 32-bit integer overflow at 2,147,483,647 seconds, which is 03:14:07 UTC on January 19, 2038. Modern systems use 64-bit integers, which last billions of years.",
                },
            ]}
        >
            <ContentBlock heading="Get the current timestamp in code">
                <SimpleTable
                    headers={["Language", "Seconds", "Milliseconds"]}
                    rows={[
                        ["JavaScript", "Math.floor(Date.now() / 1000)", "Date.now()"],
                        ["Python", "int(time.time())", "int(time.time() * 1000)"],
                        ["PHP", "time()", "round(microtime(true) * 1000)"],
                        ["Java", "Instant.now().getEpochSecond()", "System.currentTimeMillis()"],
                        ["Go", "time.Now().Unix()", "time.Now().UnixMilli()"],
                        ["SQL (PostgreSQL)", "EXTRACT(EPOCH FROM now())", "EXTRACT(EPOCH FROM now()) * 1000"],
                        ["Bash", "date +%s", "date +%s%3N"],
                    ]}
                />
                <p>
                    Scheduling jobs? Build expressions with the <Link className="text-brand underline" href="/tools/cron-job-scheduler">Cron Job Scheduler</Link>, or measure between dates with <Link className="text-brand underline" href="/tools/date-duration-calculator">Days Between Dates</Link>.
                </p>
            </ContentBlock>
        </ToolPageShell>
    );
}
