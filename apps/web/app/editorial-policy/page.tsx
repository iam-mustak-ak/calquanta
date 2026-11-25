import { SOCIAL_IMAGE } from "@/data/seo";
import { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/layout/InfoPage";

export const metadata: Metadata = {
    title: "Editorial Policy",
    description:
        "How CalQuanta's guides are researched, written, dated, sourced and corrected, and what the CalQuanta Team byline means.",
    alternates: { canonical: "/editorial-policy" },
    openGraph: {
        images: [SOCIAL_IMAGE],
        title: "Editorial Policy - CalQuanta",
        description: "How CalQuanta's guides are researched, written, dated, sourced and corrected.",
        type: "website",
        url: "https://www.calquanta.com/editorial-policy",
    },
};

export default function EditorialPolicyPage() {
    return (
        <InfoPage
            path="/editorial-policy"
            title="Editorial Policy"
            updated="2026-11-25"
            intro="CalQuanta's guides exist to explain how the calculators work and how to read their results. This page sets out the standards they follow."
        >
            <h2 id="purpose">What the guides are for</h2>
            <p>
                Each guide on the <Link href="/blog">blog</Link> explains a calculation (a loan payment, a subnet, a BMI, a date
                difference) using worked examples that you can reproduce in the matching calculator. Guides are educational. They do
                not give personal financial, tax, legal or medical advice.
            </p>

            <h2 id="authorship">Authorship</h2>
            <p>
                Guides are published under the <strong>CalQuanta Team</strong> byline. The site does not attribute articles to named
                individuals or claim professional credentials for its writers. If a guide is ever reviewed by a named expert, that
                person and their qualification will be stated on the article.
            </p>

            <h2 id="research-and-sources">Research and sources</h2>
            <ul>
                <li>
                    Figures that change by year, such as contribution limits, tax thresholds, wage bases and inflation indexes, state
                    the year they apply to and link to the primary source (for example the IRS, the Social Security Administration, the
                    Bureau of Labor Statistics or the Consumer Financial Protection Bureau).
                </li>
                <li>
                    Formulas are presented in the same form the calculator uses, so a reader can follow the arithmetic step by step.
                </li>
                <li>Worked examples state their inputs and assumptions so they can be checked in the calculator.</li>
            </ul>

            <h2 id="dates">Publication and update dates</h2>
            <p>
                Every guide shows the date it was first published. A separate &ldquo;Updated&rdquo; date appears only when the
                article receives a substantive revision, such as new figures for a tax year or a corrected example. Layout and design
                changes do not change the dates.
            </p>

            <h2 id="review">Review and updates</h2>
            <p>
                In November 2026 every published guide was reviewed for its year-specific figures, broken links and how it connects to
                the calculators it explains. Guides that depend on annual figures are due for review when new limits are published.
                Articles that need a decision from the site owner are held back from being featured or recommended until that review
                is complete.
            </p>

            <h2 id="corrections">Corrections</h2>
            <p>
                When an error is found in a guide it is corrected, and if the correction changes a figure, an example or advice, the
                article&apos;s updated date changes. See the <Link href="/contact">contact page</Link> for how to reach CalQuanta.
            </p>

            <h2 id="independence">Independence</h2>
            <p>
                CalQuanta may show advertising served by Google AdSense, which keeps the calculators free. Ads are placed separately
                from guide and calculator content, advertisers do not choose or review what is written, and no calculator result or
                guide recommendation is influenced by advertising. Guides recommend CalQuanta&apos;s own calculators where they are
                relevant to the topic, and link to official sources rather than to commercial products. See the{" "}
                <Link href="/privacy-policy#advertising">privacy policy</Link> for how advertising cookies are used.
            </p>

            <p>
                How the calculators themselves are checked is described in the{" "}
                <Link href="/content-review-policy">content review policy</Link>.
            </p>
        </InfoPage>
    );
}
