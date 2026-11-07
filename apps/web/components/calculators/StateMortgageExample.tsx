import { calculateMortgage } from "@workspace/financial-engines";
import type { StateData } from "@/data/states";

const money = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);

export function StateMortgageExample({ state }: { state: StateData }) {
  const homePrice = state.avgHomePrice;
  const downPayment = homePrice * 0.2;
  const input = {
    loanAmount: homePrice - downPayment,
    interestRate: 6.5,
    loanTermYears: 30,
    propertyTax: (homePrice * state.taxRate) / 100,
    homeInsurance: state.avgInsurance,
    startDate: new Date("2026-01-01T12:00:00Z"),
  };
  const example = calculateMortgage(input);
  const higherRate = calculateMortgage({ ...input, interestRate: 7.5 });
  return (
    <section className="max-w-4xl mx-auto px-6 py-10 space-y-6">
      <h2 className="text-2xl font-bold">
        Worked mortgage example for {state.name}
      </h2>
      <p>
        For an illustrative {money(homePrice)} home in {state.name}, a 20% down
        payment is {money(downPayment)}, leaving a {money(input.loanAmount)}{" "}
        loan. At an assumed 6.5% annual interest rate over 30 years, principal
        and interest are {money(example.monthlyPrincipalAndInterest)} per month.
        This example is a calculation scenario, not a current home-price survey
        or lender quote.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <caption className="text-left mb-3 font-semibold">
            Illustrative monthly housing costs in {state.name}
          </caption>
          <thead>
            <tr className="border-b">
              <th scope="col" className="py-3">
                Component
              </th>
              <th scope="col">Assumption</th>
              <th scope="col">Monthly amount</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <th scope="row" className="py-3 font-normal">
                Principal and interest
              </th>
              <td>30 years at 6.5%</td>
              <td>{money(example.monthlyPrincipalAndInterest)}</td>
            </tr>
            <tr className="border-b">
              <th scope="row" className="py-3 font-normal">
                Property tax
              </th>
              <td>{state.taxRate}% of home price annually</td>
              <td>{money(example.monthlyPropertyTax)}</td>
            </tr>
            <tr className="border-b">
              <th scope="row" className="py-3 font-normal">
                Home insurance
              </th>
              <td>{money(state.avgInsurance)} annually</td>
              <td>{money(example.monthlyHomeInsurance)}</td>
            </tr>
            <tr className="border-b font-semibold">
              <th scope="row" className="py-3">
                Illustrative total
              </th>
              <td>Excludes HOA and other costs</td>
              <td>{money(example.totalMonthlyPayment)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3 className="text-xl font-semibold">What changes this estimate?</h3>
      <p>
        At 7.5% instead of 6.5%, this loan&apos;s principal-and-interest payment
        rises by{" "}
        {money(
          higherRate.monthlyPrincipalAndInterest -
            example.monthlyPrincipalAndInterest,
        )}{" "}
        per month. Increasing the assumed property-tax rate by 0.25 percentage
        points adds {money((homePrice * 0.0025) / 12)} per month. Replace these
        defaults with the assessed tax bill for your property and an insurance
        quote for its location.
      </p>
      <h3 className="text-xl font-semibold">Before buying in {state.name}</h3>
      <p>
        Ask the county or municipal assessor how a purchase changes the assessed
        value and whether exemptions apply. Compare Loan Estimates from lenders
        using the same down payment and term, and include closing costs
        separately. The example assumes no PMI at 20% down; your loan product
        and lender determine actual insurance requirements.
      </p>
      <p className="text-sm">
        References:{" "}
        <a
          className="text-brand underline"
          href="https://www.consumerfinance.gov/owning-a-home/loan-estimate/"
        >
          CFPB guide to Loan Estimates
        </a>
        {" · "}
        <a
          className="text-brand underline"
          href="https://www.usa.gov/state-governments"
        >
          Find your state government
        </a>
        . Defaults are editable illustrative inputs, not verified statewide
        averages.
      </p>
    </section>
  );
}
