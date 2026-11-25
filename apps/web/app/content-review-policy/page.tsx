import { SOCIAL_IMAGE } from "@/data/seo";
import { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/layout/InfoPage";

export const metadata: Metadata = {
    title: "Content Review Policy",
    description:
        "How CalQuanta checks its calculator formulas, assumptions and worked examples, including the automated checks in its code.",
    alternates: { canonical: "/content-review-policy" },
    openGraph: {
        images: [SOCIAL_IMAGE],
        title: "Content Review Policy - CalQuanta",
        description: "How CalQuanta checks its calculator formulas, assumptions and worked examples.",
        type: "website",
        url: "https://www.calquanta.com/content-review-policy",
    },
};

export default function ContentReviewPolicyPage() {
    return (
        <InfoPage
            path="/content-review-policy"
            title="Content Review Policy"
            updated="2026-11-25"
            intro="This page explains how CalQuanta's calculator formulas, assumptions and examples are checked. It describes only the checks that currently exist."
        >
            <h2 id="where-formulas-live">Where the formulas live</h2>
            <p>
                Most calculations are implemented once, in shared calculation modules for finance, health, date and time, computing
                and physics, and the pages that need a formula use that single implementation, so a fix applies everywhere the
                formula is used. A few simpler tools, such as the QR code and barcode generators, keep their logic inside the tool
                itself; those are not yet covered by the automated checks below.
            </p>

            <h2 id="automated-checks">Automated checks</h2>
            <p>The code includes automated checks that run the calculation modules and compare their output:</p>
            <ul>
                <li>
                    <strong>Known-answer checks:</strong> calculations run against inputs with known correct results, such as a
                    standard loan payment or a unit conversion.
                </li>
                <li>
                    <strong>Baseline snapshots:</strong> the full output of each calculator for a fixed set of inputs is saved, so any
                    change in a result, however small, is detected and has to be explained before it is accepted.
                </li>
                <li>
                    <strong>Financial regression checks:</strong> year-specific figures (2026 salary and estate tax parameters,
                    historical CPI values) and the published worked examples for mortgages, extra loan payments and download times are
                    checked against their expected values.
                </li>
            </ul>
            <p>
                During the 2026 site redesign, every change was run against these checks, and no calculation result changed as a
                side effect of the redesign.
            </p>

            <h2 id="worked-examples">Worked examples on calculator pages</h2>
            <p>
                Many calculator pages have a &ldquo;How this is calculated&rdquo; section showing the formula, the meaning of each
                input, a worked example and the main limitations. The numbers in those worked examples are produced by the same
                calculation code as the calculator, and they were checked against independent hand calculations when the sections
                were written.
            </p>

            <h2 id="assumptions">Assumptions and limitations</h2>
            <p>
                Each calculator states the assumptions that affect its result, such as a fixed interest rate, a constant investment
                return, a specific tax year, or a general population formula for health estimates. When a simplification could
                mislead, it is stated next to the result or in the method section rather than hidden.
            </p>

            <h2 id="year-specific-figures">Year-specific figures</h2>
            <p>
                Tax brackets, contribution limits, wage bases and similar values are tied to a stated year. The 2026 figures used on
                the site were checked against the IRS and Social Security Administration publications in November 2026.
            </p>

            <h2 id="errors">When an error is found</h2>
            <p>
                When an error is confirmed, the calculation is corrected, the fix is tested with the affected inputs, and the method
                section on the calculator page is updated if it described the old behaviour. Recent examples include correcting how
                special characters are encoded in Wi-Fi QR codes and how ITF-14 barcode check digits are validated.
            </p>

            <h2 id="what-review-does-not-cover">What this review does not cover</h2>
            <p>
                These checks confirm that the calculators compute their stated formulas correctly. They do not make a result suitable
                for your situation, and calculator results are not reviewed or certified by licensed financial, tax, legal or medical
                professionals. See the <Link href="/disclaimer">disclaimer</Link> and the{" "}
                <Link href="/editorial-policy">editorial policy</Link> for how guides are handled.
            </p>
        </InfoPage>
    );
}
