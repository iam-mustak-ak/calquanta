import Link from "next/link";
import {
  CalculatorCallout,
  GuideArticle,
  GuideTable,
  getGuideMetadata,
} from "@/components/tools/GuideArticle";

const slug = "cron-every-15-minutes-examples-time-zones";
export const metadata = getGuideMetadata(slug);

const TOC = [
    {
        id: "the-five-field-expression-is-15",
        label: "The five-field expression is */15 * * * *"
    },
    {
        id: "read-the-fields-from-left-to-right",
        label: "Read the fields from left to right"
    },
    {
        id: "common-schedules-to-compare",
        label: "Common schedules to compare"
    },
    {
        id: "check-the-scheduler-s-time-zone-not-just-the-browser-clock",
        label: "Check the scheduler's time zone, not just the browser clock"
    },
    {
        id: "a-schedule-does-not-prevent-overlapping-work",
        label: "A schedule does not prevent overlapping work"
    },
    {
        id: "a-short-validation-workflow",
        label: "A short validation workflow"
    }
];

export default function Page() {
  return (
    <GuideArticle slug={slug} toc={TOC}>
      <section>
        <h2 id="the-five-field-expression-is-15">
          The five-field expression is <code>*/15 * * * *</code>
        </h2>
        <p>
          In conventional five-field cron syntax, this expression selects minute
          0, 15, 30, and 45 of each hour. It does not mean 15 minutes after you
          save the configuration. If you enable it at 10:07, the next matching
          clock time is 10:15, not 10:22.
        </p>
        <p>
          That distinction matters when moving from a timer that measures an
          elapsed interval to a schedule that matches calendar fields. A cron
          expression describes allowed clock values; it does not describe the
          duration of your program.
        </p>
      </section>
      <CalculatorCallout
        href="/tools/cron-job-scheduler"
        label="Build and inspect a cron expression"
      >
        Paste a five-field expression into the cron builder to read its
        explanation and examine the next-run preview. You can also change the
        fields individually.
      </CalculatorCallout>
      <section>
        <h2 id="read-the-fields-from-left-to-right">Read the fields from left to right</h2>
        <GuideTable
          caption="Five-field cron layout used by the CalQuanta builder"
          headers={["Position", "Field", "Value in the example"]}
          rows={[
            [1, "Minute", "*/15"],
            [2, "Hour", "*"],
            [3, "Day of month", "*"],
            [4, "Month", "*"],
            [5, "Day of week", "*"],
          ]}
        />
        <p>
          The step in the minute field produces four matches in each hour. The
          unrestricted hour, month, and day fields allow those minute matches
          throughout the calendar. Keep the field order beside the expression
          when editing it: moving the same characters into another field changes
          the schedule.
        </p>
      </section>
      <section>
        <h2 id="common-schedules-to-compare">Common schedules to compare</h2>
        <GuideTable
          caption="Clock-based examples for a conventional five-field scheduler"
          headers={["Expression", "Meaning", "Example matching times"]}
          rows={[
            [
              "*/15 * * * *",
              "At quarter-hour boundaries",
              "10:00, 10:15, 10:30, 10:45",
            ],
            ["15 * * * *", "At minute 15 of every hour", "10:15, 11:15, 12:15"],
            [
              "0 */2 * * *",
              "At minute 0 of every second hour",
              "00:00, 02:00, 04:00",
            ],
            [
              "0 9 * * 1-5",
              "At 09:00 on weekdays",
              "Monday through Friday at 09:00",
            ],
            [
              "0 0 * * *",
              "At local schedule midnight",
              "00:00 each matching day",
            ],
          ]}
        />
        <p>
          Compare the first two rows carefully. <code>*/15</code> is a step
          across the minute field, while <code>15</code> is one chosen minute.
          Replacing the first field with a single number changes the number of
          hourly matches from four to one.
        </p>
        <p>
          These expressions are inputs to the schedule fields. A user crontab
          line also needs the command to run. System crontab formats may require
          an additional user field. The builder generates an expression, not a
          complete deployment configuration.
        </p>
      </section>
      <section>
        <h2 id="check-the-scheduler-s-time-zone-not-just-the-browser-clock">
          Check the scheduler&apos;s time zone, not just the browser clock
        </h2>
        <p>
          CalQuanta&apos;s previews are calculated in the browser&apos;s local
          environment. Your server or hosted scheduler may use another zone. A
          preview showing 09:00 therefore does not establish when a production
          server will run a job. Read the deployment platform&apos;s scheduling
          settings and compare an upcoming run against a known date.
        </p>
        <p>
          The{" "}
          <a href="https://man7.org/linux/man-pages/man5/crontab.5.html">
            Linux crontab manual
          </a>{" "}
          describes time-zone configuration and daylight-saving behavior for the
          implementation it documents. A skipped or repeated local clock time
          can matter around a clock change. Check your actual scheduler&apos;s
          documentation rather than assuming every platform handles it
          identically.
        </p>
      </section>
      <section>
        <h2 id="a-schedule-does-not-prevent-overlapping-work">A schedule does not prevent overlapping work</h2>
        <p>
          Suppose a scheduled task starts at 10:00 and needs 22 minutes. Another
          quarter-hour boundary arrives at 10:15 while the earlier invocation is
          still working. The expression alone does not say what should happen
          next. Depending on the execution system, another process could start,
          be skipped, or wait.
        </p>
        <p>
          Before deploying, decide whether overlap is safe and how your
          application will handle retries and duplicate work. Test the command
          itself with the intended working directory, environment, and
          permissions. A correct schedule cannot repair a command that fails
          outside your interactive shell.
        </p>
      </section>
      <section>
        <h2 id="a-short-validation-workflow">A short validation workflow</h2>
        <ol>
          <li>
            Confirm the destination uses five fields. Do not paste a
            Quartz-style expression with a seconds field into this builder.
          </li>
          <li>
            Enter <code>*/15 * * * *</code> and inspect several upcoming times.
          </li>
          <li>
            Compare the intended time zone with the deployment scheduler&apos;s
            configuration.
          </li>
          <li>
            Run the command separately and decide how overlapping or repeated
            invocations should behave.
          </li>
          <li>
            After deployment, inspect execution logs. A preview is not evidence
            that a real job ran.
          </li>
        </ol>
        <p>
          The CalQuanta{" "}
          <Link href="/tools/cron-job-scheduler">
            cron expression generator
          </Link>{" "}
          supports building, explaining, and previewing schedules. It does not
          install a job, run a command, or monitor a server.
        </p>
      </section>
    </GuideArticle>
  );
}
