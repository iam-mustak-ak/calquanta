import { SOCIAL_IMAGE } from "@/data/seo";
import { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/layout/InfoPage";

export const metadata: Metadata = {
    title: "Disclaimer",
    description:
        "The limits of CalQuanta's calculator results and guides, including financial, tax and health estimates. Results are estimates, not professional advice.",
    alternates: { canonical: "/disclaimer" },
    openGraph: {
        images: [SOCIAL_IMAGE],
        title: "Disclaimer - CalQuanta",
        description: "The limits of CalQuanta's calculator results and guides.",
        type: "website",
        url: "https://www.calquanta.com/disclaimer",
    },
};

export default function DisclaimerPage() {
    return (
        <InfoPage
            path="/disclaimer"
            title="Disclaimer"
            updated="2026-11-25"
            intro="CalQuanta's calculators and guides give estimates for general information. Please read the limits below before relying on a result."
        >
            <h2 id="estimates">Results are estimates</h2>
            <p>
                Every result depends on the values you enter and on the assumptions the calculator uses, which are shown on each
                calculator page. A small change in an input, such as an interest rate, a tax year or a body measurement, can change a
                result significantly. Check the inputs and assumptions before using a result.
            </p>

            <h2 id="financial">Financial and tax calculators</h2>
            <ul>
                <li>
                    Loan, mortgage and credit card results assume the rate and payment pattern shown. Your lender&apos;s figures, fees
                    and rounding may differ; the Loan Estimate or statement from your lender is the authoritative number.
                </li>
                <li>
                    Investment and retirement projections assume a constant rate of return. They are illustrations, not forecasts, and
                    past performance does not predict future returns.
                </li>
                <li>
                    Tax and payroll figures apply to the tax year stated on the page and simplify state, local and individual rules.
                    They are not tax advice and are not a substitute for a tax professional or official tax software.
                </li>
            </ul>

            <h2 id="health">Health and fitness calculators</h2>
            <p>
                BMI, body fat, calorie, ideal-weight, pregnancy and similar calculators use general population formulas. They do not
                account for your medical history, and they cannot diagnose or rule out any condition. Talk to a doctor or other
                qualified health professional before making decisions about your health, diet or pregnancy.
            </p>

            <h2 id="technical">Technology and other tools</h2>
            <p>
                Network, conversion, encoding and generator tools are aids. Test their output (for example a subnet plan, a cron
                schedule or a printed barcode) in your own environment before relying on it for anything important.
            </p>

            <h2 id="guides">Guides and examples</h2>
            <p>
                Guides explain how calculations work using example figures. Examples are not recommendations, and figures that change
                over time are stated for a specific year. See the <Link href="/editorial-policy">editorial policy</Link> for how
                guides are written and updated.
            </p>

            <h2 id="no-relationship">No professional relationship</h2>
            <p>
                Using CalQuanta does not create a client, adviser or patient relationship. CalQuanta is not a financial adviser, tax
                preparer, lender, law firm or healthcare provider.
            </p>

            <h2 id="external-links">External links</h2>
            <p>
                Guides link to outside sources such as government agencies. CalQuanta does not control those sites and is not
                responsible for their content.
            </p>

            <p>
                The <Link href="/terms-of-service">terms of service</Link> set out the conditions of use, including liability, and the{" "}
                <Link href="/content-review-policy">content review policy</Link> explains how calculations are checked.
            </p>
        </InfoPage>
    );
}
