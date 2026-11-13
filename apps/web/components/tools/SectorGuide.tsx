const guides = {
  education: {
    title: "Planning course results with an education calculator",
    paragraphs: [
      "Use the GPA calculator to explore how course grades and credit hours contribute to a weighted average. Start by selecting the grading scale used by your school, then add each course with its grade and credit value. A course with more credits contributes more to the result than a course with fewer credits, so a simple average of letter grades can give a different answer.",
      "For example, on a scale where an A earns four points and a B earns three, an A in a three-credit course contributes twelve quality points. A B in a one-credit course contributes three more. Dividing the fifteen quality points by four total credits gives a GPA of 3.75. This example shows why recording the correct course weight matters before comparing possible outcomes.",
      "To compare study scenarios, keep completed grades fixed and change the grade for a course that is still in progress. Compare the resulting average with your starting estimate. Include all courses that belong in the calculation, and distinguish a single term from a cumulative record. If you are estimating a cumulative GPA, you need the relevant grades and credit weights from earlier terms as well.",
      "Check your institution's rules before treating an estimate as an official result. Schools can handle repeated courses, transfer credits, pass or fail classes, rounding and plus or minus grades differently. Percentage conversion also depends on the chosen scale. Use the linked guide to understand the arithmetic, then compare the inputs with your transcript or course handbook. The calculator supports planning; your institution determines the final academic record.",
    ],
    links: [{ href: "/tools/gpa-calculator", label: "Open the credit-weighted GPA calculator" }, { href: "/blog/ultimate-gpa-calculator-guide", label: "Read the GPA calculation guide" }],
  },
  health: {
    title: "Choosing a health and fitness estimate",
    paragraphs: [
      "Choose a calculator according to the question you want to explore. The BMI calculator relates weight to height. The calorie calculator estimates daily energy needs from its selected inputs and activity setting. The body fat calculator uses body measurements to estimate composition, while the ideal weight calculator compares formula-based weight estimates. These tools describe different quantities, so their results should not be treated as interchangeable measurements.",
      "Before calculating, check the units for every field. A height entered in centimeters is different from the same number entered in inches, and kilograms are different from pounds. Use the labels shown beside each input rather than assuming that every tool starts in the same unit system. When entering circumference measurements, follow that tool's instructions and use the same measurement method when comparing results later.",
      "For a useful comparison, keep your original inputs available and change one assumption at a time. For example, you can compare how the calorie estimate changes when you select a different activity setting while leaving the other inputs unchanged. This helps separate a change in the equation's assumptions from a change in the measurements you entered. Review the explanation below the calculator to see what its result represents.",
      "A result from a formula is an estimate rather than a personal diagnosis, measured body composition or prescribed food intake. Read each calculator's limitations before applying its output to a decision. Avoid combining the numbers from several tools into a conclusion that none of them is designed to provide. If you need an interpretation for your individual health circumstances, discuss the inputs and result with an appropriately qualified clinician rather than relying on a directory summary.",
    ],
    links: [{ href: "/tools/bmi-calculator", label: "Compare height and weight with the BMI calculator" }, { href: "/tools/calorie-calculator", label: "Explore the calorie calculator's assumptions" }, { href: "/tools/body-fat-calculator", label: "Review the body fat measurement inputs" }, { href: "/tools/ideal-weight-calculator", label: "Compare ideal weight formulas" }],
  },
  science: {
    title: "Working with units, speed and motion",
    paragraphs: [
      "Use the science calculators to translate a question into clearly defined quantities. The speed calculator connects distance, time and average speed. The temperature calculator converts between temperature scales. The velocity calculator works with the quantities in constant-acceleration motion equations. Choose the tool that matches your model before entering numbers, because a unit conversion and a physical motion calculation answer different kinds of questions.",
      "Start by writing down the known values and the quantity you want to find. If a trip covers 150 kilometers in two hours, distance divided by time gives an average speed of 75 kilometers per hour. That average does not describe the speed at every moment during the journey. Keep the distinction between a whole-trip average and an instantaneous value in mind when interpreting a result or comparing it with a problem statement.",
      "For motion involving acceleration, check that the selected equation's assumptions match the example. Constant acceleration means that velocity changes at a steady rate over the modeled interval. Choose a consistent direction for signed quantities, and do not mix a duration measured in seconds with an acceleration expressed using a different time unit. The explanation beside the velocity calculator helps identify the quantities used in each calculation.",
      "For temperature conversion, select the starting scale and read the output label carefully. Zero degrees on one scale does not necessarily represent zero on another, so temperature conversion can require an offset as well as a multiplier. As a quick check, zero degrees Celsius corresponds to 32 degrees Fahrenheit. Keep extra decimal places while working and round the final answer to suit the precision of the original inputs. A more detailed-looking number does not make an uncertain measurement more accurate.",
    ],
    links: [{ href: "/tools/speed-calculator", label: "Calculate average speed, distance or time" }, { href: "/tools/temperature-calculator", label: "Convert temperature scales" }, { href: "/tools/velocity-calculator", label: "Explore constant-acceleration motion" }],
  },
  time: {
    title: "Choosing between calendar dates and clock times",
    paragraphs: [
      "Choose a date or time tool based on the type of interval you need. Use the date duration calculator to compare two calendar dates, the date calculator to move forward or backward from a starting date, and the day of the week calculator to identify a weekday. The age calculator expresses the interval from a birth date, while the time calculator compares or shifts clock times.",
      "Before comparing dates, decide whether you want elapsed time or a count that includes both endpoints. From the first day of a month to the second day is one elapsed day, but a list containing both dates has two calendar entries. This distinction matters when you describe an event's duration or count days on a schedule. Check the selected tool's explanation and options instead of assuming that every date question uses the same counting convention.",
      "Calendar months also have different lengths, so adding a month is not always equivalent to adding thirty days. Around the end of a month, review the actual resulting date rather than converting a month interval into a fixed number of hours. For age calculations, verify both the birth date and the comparison date. For weekday checks, confirm the year as well as the month and day before using the result in a plan.",
      "A clock-time calculation answers a narrower question than an exact timestamp comparison. Eight in the morning to five in the afternoon spans nine hours on the same day before any breaks are deducted. Overnight intervals, time zones and daylight-saving changes need additional context; do not assume that a clock-only result includes those adjustments. Record the intended dates and locations when planning an actual event. For recurring automated tasks rather than human schedules, the separate cron scheduler is available in the technology directory.",
    ],
    links: [{ href: "/tools/date-duration-calculator", label: "Compare two calendar dates" }, { href: "/tools/date-calculator", label: "Add or subtract a date interval" }, { href: "/tools/time-calculator", label: "Compare or shift clock times" }, { href: "/tools/age-calculator", label: "Calculate age at a chosen date" }, { href: "/tools/day-of-week-calculator", label: "Find a date's weekday" }],
  },
};

export function SectorGuide({ sector }: { sector?: string }) {
  if (!sector || !Object.hasOwn(guides, sector)) return null;
  const guide = guides[sector as keyof typeof guides];
  return (
    <section className="mt-12 space-y-5 border-t border-slate-200 pt-8 dark:border-slate-800" aria-labelledby="sector-guide-title" data-sector-guide={sector}>
      <h2 id="sector-guide-title" className="cq-heading">{guide.title}</h2>
      {guide.paragraphs.map((paragraph) => <p key={paragraph} className="leading-relaxed text-slate-600 dark:text-slate-400">{paragraph}</p>)}
      <ul className="space-y-2">
        {guide.links.map(({ href, label }) => <li key={href}><a className="text-brand underline underline-offset-4" href={href}>{label}</a></li>)}
      </ul>
    </section>
  );
}
