import Link from "next/link";
import {
  CalculatorCallout,
  GuideArticle,
  GuideTable,
  getGuideMetadata,
} from "@/components/tools/GuideArticle";

const slug = "extra-100-student-loan-payment-example";
export const metadata = getGuideMetadata(slug);

const TOC = [
    {
        id: "what-does-an-extra-100-actually-change",
        label: "What does an extra $100 actually change?"
    },
    {
        id: "the-example-30-000-at-5-5-over-10-years",
        label: "The example: $30,000 at 5.5% over 10 years"
    },
    {
        id: "why-the-saving-is-more-than-a-shorter-final-year",
        label: "Why the saving is more than a shorter final year"
    },
    {
        id: "how-to-check-the-example-with-your-own-inputs",
        label: "How to check the example with your own inputs"
    },
    {
        id: "ask-how-your-servicer-will-allocate-the-extra-money",
        label: "Ask how your servicer will allocate the extra money"
    },
    {
        id: "when-this-model-does-not-answer-the-whole-question",
        label: "When this model does not answer the whole question"
    }
];

export default function Page() {
  return (
    <GuideArticle slug={slug} toc={TOC}>
      <section>
        <h2 id="what-does-an-extra-100-actually-change">What does an extra $100 actually change?</h2>
        <p>
          In a fixed-rate repayment model, paying an extra $100 each month
          reduces the balance faster. Later interest is then calculated on a
          smaller balance. The saving depends on the starting balance, rate,
          remaining term, and whether you keep making the extra payment.
        </p>
        <p>
          For the example below, the extra payment reduces modeled interest by
          about $2,753 and finishes the loan 34 months sooner. Those figures are
          not a promise for every borrower: they come from one stated set of
          inputs.
        </p>
      </section>
      <CalculatorCallout
        href="/tools/student-loan-calculator"
        label="Compare your loan with extra payments"
      >
        Use your own balance, interest rate, and repayment term. Compare the
        standard schedule with an extra monthly payment before drawing a
        conclusion from someone else&apos;s example.
      </CalculatorCallout>
      <section>
        <h2 id="the-example-30-000-at-5-5-over-10-years">The example: $30,000 at 5.5% over 10 years</h2>
        <p>
          Assume $30,000 of principal, a constant 5.5% annual rate, 120 monthly
          payments, no fees, and no additional borrowing. The model calculates
          interest monthly at 5.5% divided by 12. Payments are applied after
          that month&apos;s interest. The final payment is reduced to the amount
          needed to clear the balance.
        </p>
        <GuideTable
          caption="Monthly repayment model, rounded to cents for display"
          headers={["Result", "Standard payment", "With $100 extra"]}
          rows={[
            ["Regular monthly amount", "$325.58", "$425.58"],
            ["Number of payment months", "120", "86"],
            ["Total interest", "$9,069.46", "$6,316.14"],
            ["Total paid", "$39,069.46", "$36,316.14"],
            ["Interest saved", "—", "$2,753.32"],
            ["Time saved", "—", "34 months"],
          ]}
        />
        <p>
          The displayed monthly amounts are rounded, while the calculation keeps
          more precision internally. A real loan&apos;s rounding and accrual
          rules can produce slightly different totals. Here, 86 months is seven
          years and two months, compared with ten years in the standard
          scenario.
        </p>
      </section>
      <section>
        <h2 id="why-the-saving-is-more-than-a-shorter-final-year">Why the saving is more than a shorter final year</h2>
        <p>
          In the first month, interest in this model is $137.50: $30,000
          multiplied by 0.055 and divided by 12. With the standard payment,
          about $188.08 reduces principal. With the extra $100, about $288.08
          reduces principal. That lower closing balance becomes the next
          month&apos;s starting point.
        </p>
        <p>
          The payment is not simply moved from the end of the schedule to the
          beginning. It changes the balance on which subsequent interest is
          calculated. This is why a comparison should follow the whole
          amortization schedule rather than multiply the extra payment by an
          assumed interest rate.
        </p>
      </section>
      <section>
        <h2 id="how-to-check-the-example-with-your-own-inputs">How to check the example with your own inputs</h2>
        <ol>
          <li>
            Open the student loan calculator and enter $30,000, 5.5%, and 10
            years.
          </li>
          <li>
            Start with no extra payment and note the monthly payment and total
            interest.
          </li>
          <li>
            Add $100 per month and compare the time saved and interest saved.
          </li>
          <li>
            Replace the example values with your actual loan details and repeat
            the comparison.
          </li>
        </ol>
        <p>
          If you know your monthly budget but want to solve for the payoff
          timeline, use the{" "}
          <Link href="/tools/student-loan-repayment-calculator">
            student loan payoff calculator
          </Link>
          . That tool starts from a payment amount rather than a chosen loan
          term.
        </p>
      </section>
      <section>
        <h2 id="ask-how-your-servicer-will-allocate-the-extra-money">Ask how your servicer will allocate the extra money</h2>
        <p>
          The{" "}
          <a href="https://www.consumerfinance.gov/ask-cfpb/how-is-my-student-loan-payment-applied-to-my-account-en-605/">
            CFPB describes the usual payment order as fees, then interest, then
            principal
          </a>
          . It also explains why borrowers should ask about instructions for
          excess payments and whether a due date is being advanced. Review the
          transaction history rather than assuming that a lower next bill means
          the loan will finish earlier.
        </p>
        <p>
          Paid-ahead status and principal reduction should not be treated as
          interchangeable concepts. Ask the servicer what happened to the money,
          what remains due, and how to maintain your intended payment schedule.
        </p>
      </section>
      <section>
        <h2 id="when-this-model-does-not-answer-the-whole-question">When this model does not answer the whole question</h2>
        <p>
          Daily interest, variable rates, fees, payment pauses, multiple loan
          groups, and changing monthly payments can all change the result. This
          example also does not calculate eligibility for income-driven plans or
          loan forgiveness. A plan-specific comparison can have a different
          objective from simply minimizing the interest in this fixed-payment
          model.
        </p>
        <p>
          For federal plan comparisons, consult the current{" "}
          <a href="https://studentaid.gov/articles/repayment-calculator/">
            Federal Student Aid repayment calculator guidance
          </a>
          . For the mechanics of the CalQuanta tools, continue with the{" "}
          <Link href="/blog/ultimate-student-loan-repayment-guide">
            student loan repayment guide
          </Link>
          .
        </p>
      </section>
    </GuideArticle>
  );
}
