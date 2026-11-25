import Link from "next/link";
import {
  CalculatorCallout,
  GuideArticle,
  GuideTable,
  getGuideMetadata,
} from "@/components/tools/GuideArticle";

const slug = "mortgage-payment-vs-principal-interest-example";
export const metadata = getGuideMetadata(slug);

const TOC = [
    {
        id: "the-short-answer-a-loan-payment-is-only-part-of-the-housing-",
        label: "The short answer: a loan payment is only part of the housing budget"
    },
    {
        id: "a-300-000-loan-from-1-896-to-a-2-486-monthly-budget",
        label: "A $300,000 loan: from $1,896 to a $2,486 monthly budget"
    },
    {
        id: "how-to-reproduce-the-example-in-the-calculator",
        label: "How to reproduce the example in the calculator"
    },
    {
        id: "why-an-escrow-payment-can-change-when-the-rate-does-not",
        label: "Why an escrow payment can change when the rate does not"
    },
    {
        id: "which-number-should-i-compare-on-a-loan-estimate",
        label: "Which number should I compare on a Loan Estimate?"
    }
];

export default function Page() {
  return (
    <GuideArticle slug={slug} toc={TOC}>
      <section>
        <h2 id="the-short-answer-a-loan-payment-is-only-part-of-the-housing-">
          The short answer: a loan payment is only part of the housing budget
        </h2>
        <p>
          A mortgage principal-and-interest figure tells you what repays the
          loan. It does not, by itself, tell you what owning the home costs each
          month. Property taxes, homeowners insurance, mortgage insurance, and
          association dues can make the budget substantially larger. Comparing
          two numbers without checking their components is an easy way to
          compare unlike offers.
        </p>
        <p>
          The{" "}
          <a href="https://www.consumerfinance.gov/ask-cfpb/on-a-mortgage-whats-the-difference-between-my-principal-and-interest-payment-and-my-total-monthly-payment-en-1941/">
            CFPB distinguishes principal and interest from the total monthly
            payment
          </a>
          . Its explanation also notes that association dues are often paid
          separately. Include them in your housing budget even when they are not
          collected by the mortgage servicer.
        </p>
      </section>
      <CalculatorCallout
        href="/tools/mortgage-calculator"
        label="Build your monthly mortgage estimate"
      >
        Have a home price and down payment in mind? Enter them with your own tax
        bill, insurance estimate, and loan terms to see the components
        separately.
      </CalculatorCallout>
      <section>
        <h2 id="a-300-000-loan-from-1-896-to-a-2-486-monthly-budget">A $300,000 loan: from $1,896 to a $2,486 monthly budget</h2>
        <p>
          Consider a $350,000 home with a $50,000 down payment, leaving a
          $300,000 loan. Assume a fixed 6.5% annual interest rate and 30 years
          of monthly payments. The principal-and-interest calculation is
          approximately $1,896.20 per month.
        </p>
        <p>
          Now add the illustrative costs below. The tax, insurance, PMI, and
          association amounts are example inputs, not current averages or an
          offer from a lender.
        </p>
        <GuideTable
          caption="Illustrative monthly housing budget"
          headers={["Component", "Assumption", "Monthly amount"]}
          rows={[
            [
              "Principal and interest",
              "$300,000 at 6.5% for 30 years",
              "$1,896.20",
            ],
            ["Property tax", "$3,600 per year", "$300.00"],
            ["Homeowners insurance", "$1,500 per year", "$125.00"],
            ["PMI", "Illustrative monthly premium", "$90.00"],
            ["HOA dues", "Paid separately in this example", "$75.00"],
            ["Total housing budget", "All five components", "$2,486.20"],
          ]}
        />
        <p>
          The difference is $590 each month, or $7,080 over a year. That
          difference does not mean the loan amortization formula is wrong. It
          means the smaller figure answers a narrower question. This budget
          still excludes maintenance, utilities, closing costs, and any other
          ownership expenses you would need to fund.
        </p>
      </section>
      <section>
        <h2 id="how-to-reproduce-the-example-in-the-calculator">How to reproduce the example in the calculator</h2>
        <ol>
          <li>Enter a home price of $350,000 and a down payment of $50,000.</li>
          <li>Choose a 30-year term and enter a 6.5% rate.</li>
          <li>
            Enter $300 in the monthly property-tax field and $125 in the monthly
            insurance field. These correspond to $3,600 and $1,500 annually.
          </li>
          <li>
            Set the monthly PMI assumption to $90 and monthly HOA dues to $75.
          </li>
          <li>
            Compare principal and interest with the combined monthly total.
          </li>
        </ol>
        <p>
          The payment breakdown answers the budgeting question. The{" "}
          <Link href="/tools/amortization-schedule">
            amortization calculator
          </Link>{" "}
          answers a different question: how principal and interest change over
          the life of a fixed-rate loan.
        </p>
      </section>
      <section>
        <h2 id="why-an-escrow-payment-can-change-when-the-rate-does-not">Why an escrow payment can change when the rate does not</h2>
        <p>
          A fixed interest rate does not freeze property taxes or insurance
          premiums. If those bills change, the amount collected for them can
          change too. Conversely, not having an escrow account does not make
          those costs disappear; it changes who pays the bills and when.
        </p>
        <p>
          See the{" "}
          <a href="https://www.consumerfinance.gov/ask-cfpb/what-is-an-escrow-or-impound-account-en-140/">
            CFPB explanation of escrow accounts
          </a>{" "}
          for the distinction. For a comparison between lenders, check which
          bills are included in each offer rather than comparing the largest
          displayed number alone.
        </p>
      </section>
      <section>
        <h2 id="which-number-should-i-compare-on-a-loan-estimate">Which number should I compare on a Loan Estimate?</h2>
        <p>
          Read the Projected Payments section and check the tax, insurance, and
          assessment information alongside it. If one lender collects an expense
          and another leaves you to pay it directly, first compare equivalent
          loan costs, then build a complete household budget for each scenario.
          The{" "}
          <a href="https://www.consumerfinance.gov/owning-a-home/loan-estimate/">
            CFPB Loan Estimate explainer
          </a>{" "}
          shows where the relevant figures appear.
        </p>
        <h3>Does PMI last for the full loan term?</h3>
        <p>
          It may not. The conditions depend on the loan and its insurance rules.
          The CalQuanta mortgage model treats the PMI input as constant when
          calculating lifetime totals, so those totals are not a forecast of the
          date PMI will end. Check your loan documents before assuming a
          cancellation date.
        </p>
        <h3>Is this an affordability decision?</h3>
        <p>
          No. It is a way to make the cost components visible. An affordability
          decision also needs your other expenses, cash reserves, and actual
          financing terms. For the broader calculation method, read the{" "}
          <Link href="/blog/ultimate-mortgage-calculator-guide">
            mortgage calculator guide
          </Link>
          .
        </p>
      </section>
    </GuideArticle>
  );
}
