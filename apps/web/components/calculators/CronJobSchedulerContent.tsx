import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@workspace/ui/components/accordion";
import { Clock, Code2, RefreshCw, Shield } from "lucide-react";

export function CronJobSchedulerContent() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
            <section className="space-y-6">
                <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                    What is a Cron Job?
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p className="text-lg leading-relaxed">
                        A <strong>cron job</strong> is a time-based task scheduler in Unix-like
                        operating systems. The name &quot;cron&quot; comes from the Greek word
                        for time, <em>chronos</em>. Cron allows users and administrators to
                        schedule scripts, commands, or programs to run at fixed times or
                        intervals automatically—without any manual intervention.
                    </p>
                    <p>
                        Cron expressions are used by countless systems—Linux crontab, GitHub
                        Actions, Kubernetes CronJobs, AWS EventBridge, Vercel Cron, and more.
                        Mastering the syntax unlocks powerful automation across the entire
                        DevOps and backend ecosystem.
                    </p>
                </div>
            </section>

            <div className="grid md:grid-cols-2 gap-8 py-8">
                {[
                    {
                        icon: <Clock className="w-6 h-6" />,
                        title: "Precision Scheduling",
                        body: "Run tasks at the exact minute, hour, or day you need. Cron supports granularity from every minute to once a year—and everything in between.",
                    },
                    {
                        icon: <RefreshCw className="w-6 h-6" />,
                        title: "Automated Workflows",
                        body: "Replace manual, error-prone processes with reliable, repeatable automation. Backups, reports, data pipelines, and notifications can all be cron-driven.",
                    },
                    {
                        icon: <Shield className="w-6 h-6" />,
                        title: "System Maintenance",
                        body: "Schedule log rotation, cache clearing, certificate renewals, and health checks to keep systems running smoothly without human oversight.",
                    },
                    {
                        icon: <Code2 className="w-6 h-6" />,
                        title: "Cross-Platform Support",
                        body: "The cron expression format is supported on Linux, macOS, GitHub Actions, AWS Lambda, GCP Cloud Scheduler, and many more platforms.",
                    },
                ].map((card) => (
                    <div
                        key={card.title}
                        className="bg-slate-50 dark:bg-slate-900 p-8 rounded-4xl border border-slate-100 dark:border-slate-800"
                    >
                        <div className="bg-brand/10 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 text-brand">
                            {card.icon}
                        </div>
                        <h3 className="text-xl font-bold mb-3">{card.title}</h3>
                        <p className="text-sm text-slate-500 leading-relaxed">{card.body}</p>
                    </div>
                ))}
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                    Understanding the 5 Cron Fields
                </h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm border-collapse">
                        <thead>
                            <tr className="bg-slate-100 dark:bg-slate-800">
                                <th className="text-left px-5 py-3 font-black text-slate-900 dark:text-white rounded-tl-xl">
                                    Position
                                </th>
                                <th className="text-left px-5 py-3 font-black text-slate-900 dark:text-white">
                                    Field
                                </th>
                                <th className="text-left px-5 py-3 font-black text-slate-900 dark:text-white">
                                    Allowed Values
                                </th>
                                <th className="text-left px-5 py-3 font-black text-slate-900 dark:text-white rounded-tr-xl">
                                    Special Chars
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                            {[
                                ["1st", "Minute", "0–59", "* , - /"],
                                ["2nd", "Hour", "0–23", "* , - /"],
                                ["3rd", "Day of Month", "1–31", "* , - / ?"],
                                ["4th", "Month", "1–12", "* , - /"],
                                ["5th", "Day of Week", "0–7 (0&7=Sun)", "* , - /"],
                            ].map(([pos, field, vals, chars], i) => (
                                <tr
                                    key={pos}
                                    className={
                                        i % 2 === 0
                                            ? "bg-white dark:bg-slate-900/50"
                                            : "bg-slate-50/50 dark:bg-slate-800/30"
                                    }
                                >
                                    <td className="px-5 py-3 font-mono font-bold text-brand">
                                        {pos}
                                    </td>
                                    <td className="px-5 py-3 font-bold text-slate-800 dark:text-slate-200">
                                        {field}
                                    </td>
                                    <td className="px-5 py-3 font-mono text-slate-500">
                                        {vals}
                                    </td>
                                    <td className="px-5 py-3 font-mono text-slate-500">
                                        {chars}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                    Special Character Reference
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                    {[
                        {
                            char: "*",
                            name: "Wildcard",
                            example: "* in hour",
                            desc: 'Matches any value. "Every hour"',
                        },
                        {
                            char: "*/n",
                            name: "Step",
                            example: "*/15 in minute",
                            desc: 'Repeats every n units. "Every 15 minutes"',
                        },
                        {
                            char: "a-b",
                            name: "Range",
                            example: "1-5 in dow",
                            desc: 'Matches values a through b. "Mon–Fri"',
                        },
                        {
                            char: "a,b,c",
                            name: "List",
                            example: "1,15 in dom",
                            desc: 'Matches any listed value. "1st and 15th"',
                        },
                    ].map((item) => (
                        <div
                            key={item.char}
                            className="flex items-start gap-4 p-6 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800"
                        >
                            <div className="shrink-0 w-12 h-12 bg-brand/10 rounded-2xl flex items-center justify-center font-mono font-black text-brand text-lg">
                                {item.char}
                            </div>
                            <div>
                                <p className="font-bold text-slate-800 dark:text-slate-200 text-sm">
                                    {item.name}
                                </p>
                                <p className="text-xs text-brand font-mono mb-1">
                                    {item.example}
                                </p>
                                <p className="text-xs text-slate-500 leading-relaxed">
                                    {item.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                    Frequently Asked Questions
                </h2>
                <Accordion type="single" collapsible className="w-full">
                    {[
                        {
                            q: "What is the difference between cron and a cron job?",
                            a: "Cron is the daemon (background service) that reads a crontab (cron table) file and executes scheduled commands. A cron job refers to an individual entry in that crontab—a specific task scheduled by cron.",
                        },
                        {
                            q: "How does cron handle missed jobs?",
                            a: "Standard cron does not automatically retry missed jobs (e.g. if the system was off at the scheduled time). If you need guaranteed execution, consider tools like systemd timers with Persistent=true or job queue systems like Celery or Sidekiq.",
                        },
                        {
                            q: "Can cron run a job more frequently than every minute?",
                            a: "No—the standard cron resolution is one minute. For sub-minute scheduling, you can chain loops inside a script, use sleep commands, or switch to a tool like systemd timers which supports finer granularity.",
                        },
                        {
                            q: "Is 0 or 7 for Sunday in day-of-week?",
                            a: "Both! The cron standard accepts 0 or 7 as Sunday. Most implementations treat them identically, so you can use whichever you find more readable.",
                        },
                        {
                            q: "How do I edit my crontab on Linux?",
                            a: 'Run `crontab -e` in your terminal. This opens your personal crontab in the default editor. Use `crontab -l` to list current jobs and `crontab -r` to remove them. Always test new entries carefully!',
                        },
                        {
                            q: "What timezone does cron use?",
                            a: "By default cron uses the system timezone of the server it runs on. Some systems (and cloud schedulers like GitHub Actions or AWS EventBridge) let you specify a timezone explicitly per job.",
                        },
                    ].map((item, i) => (
                        <AccordionItem key={i} value={`item-${i}`}>
                            <AccordionTrigger className="text-left py-4 hover:no-underline font-bold">
                                {item.q}
                            </AccordionTrigger>
                            <AccordionContent className="text-slate-500 leading-relaxed">
                                {item.a}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </section>

            <section className="bg-slate-900 rounded-4xl p-10 md:p-16 text-center text-white relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-full bg-brand/5 group-hover:bg-brand/10 transition-colors duration-700" />
                <h2 className="text-3xl md:text-4xl font-black mb-6 relative z-10">
                    Automate Smarter with CalQuanta
                </h2>
                <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10 relative z-10 leading-relaxed">
                    From financial planning to developer tooling, CalQuanta provides the
                    calculators and tools you need to make data-driven decisions every day.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
                    <span className="flex items-center gap-2 px-6 py-3 bg-white/5 rounded-2xl font-bold text-sm border border-white/10 italic">
                        <Clock className="w-4 h-4 text-brand" />
                        Precise Scheduling
                    </span>
                    <span className="flex items-center gap-2 px-6 py-3 bg-white/5 rounded-2xl font-bold text-sm border border-white/10 italic">
                        <Shield className="w-4 h-4 text-brand" />
                        Zero Dependencies
                    </span>
                </div>
            </section>
        </div>
    );
}
