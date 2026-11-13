import Link from "next/link";

const subjects = [
  { name: "Finance", sector: "finance", text: "Compare loan payments, interest costs and savings growth. For a mortgage, include property tax and insurance when comparing the total monthly payment with principal and interest alone." },
  { name: "Health and fitness", sector: "health", text: "Estimate BMI, body composition, daily calorie needs and ideal-weight ranges. Treat these results as general estimates: individual health needs and clinical assessments can differ from a formula." },
  { name: "Dates and time", sector: "time", text: "Find the interval between two dates, add time to a starting date, or check a weekday. Confirm whether your task includes the end date before using a duration for planning." },
  { name: "Science", sector: "science", text: "Convert temperature units or solve speed and motion problems. Keep units consistent and distinguish constant speed from constant acceleration when choosing a calculation." },
  { name: "Technology", sector: "tech", text: "Calculate download times, convert number systems, plan subnets or create QR codes and barcodes. Check the required output format and test generated codes before printing a batch." },
  { name: "Education", sector: "education", text: "Calculate a credit-weighted GPA from course grades. Choose a grading scale that matches your school, and check its policy for repeated courses or grades excluded from the official average." },
];

export function CalculatorGuide() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12" aria-labelledby="choose-calculator">
      <h2 id="choose-calculator" className="cq-heading">Choose a calculator for your question</h2>
      <p className="my-6 text-slate-600 dark:text-slate-400">
        Start with the decision you need to make, then select a tool below. Enter
        your own assumptions and change one input at a time to compare scenarios.
        Each calculator includes an explanation of its method and limitations;
        related guides offer worked examples. Estimates support planning and do
        not replace a lender quote, medical assessment or official school record.
      </p>
      <dl className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {subjects.map(({ name, sector, text }) => (
          <div key={sector}>
            <dt className="text-lg font-bold"><Link className="text-brand hover:underline" href={`/tools?sector=${sector}`}>{name} calculators</Link></dt>
            <dd className="mt-2 text-slate-600 dark:text-slate-400 leading-relaxed">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
