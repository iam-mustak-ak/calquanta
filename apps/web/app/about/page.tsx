import { SOCIAL_IMAGE } from "@/data/seo";
import { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/layout/InfoPage";
import { blogPosts } from "@/data/posts";
import { toolsData } from "@/data/tools";
import { categoryLinks } from "@/components/layout/nav-links";

export const metadata: Metadata = {
    title: { absolute: "About CalQuanta | Free Online Calculators & Guides" },
    description:
        "What CalQuanta is, who its free calculators and guides are for, how results are calculated, and the limits of what they can tell you.",
    alternates: {
        canonical: "/about",
    },
    openGraph: {
        images: [SOCIAL_IMAGE],
        title: "About CalQuanta",
        description: "Free online calculators with visible assumptions, and guides that explain the math behind them.",
        type: "website",
        url: "https://www.calquanta.com/about",
    },
};

export default function AboutPage() {
    return (
        <InfoPage
            path="/about"
            title="About CalQuanta"
            intro="CalQuanta is a free collection of online calculators and explanatory guides. Each calculator shows the formula and assumptions it uses, so you can check how a result was produced."
        >
            <h2 id="what-calquanta-offers">What CalQuanta offers</h2>
            <p>
                The site currently has {toolsData.length} calculators across {categoryLinks.length} categories and {blogPosts.length}{" "}
                guides. Calculators cover:
            </p>
            <ul>
                {categoryLinks.map((category) => (
                    <li key={category.slug}>
                        <Link href={category.href}>{category.label}</Link>: {category.description.toLowerCase()}.
                    </li>
                ))}
            </ul>
            <p>
                Guides on the <Link href="/blog">blog</Link> explain the formulas behind the calculators with worked examples. Every
                calculator and guide is free to use, and no account or registration is needed.
            </p>

            <h2 id="who-it-is-for">Who it is for</h2>
            <p>
                CalQuanta is for people who want a quick, checkable estimate: someone comparing loan payments before talking to a
                lender, a student working out a GPA, a developer converting a subnet or a cron schedule, or anyone who wants to see
                the arithmetic rather than just a number. The tools are general-purpose. They are not a substitute for a financial,
                tax, legal or medical professional who knows your circumstances.
            </p>

            <h2 id="methodology" className="scroll-mt-24">
                How our calculators and guides work
            </h2>
            <p>
                CalQuanta provides interactive calculation tools and educational guides. Results depend on the values you enter and
                the assumptions shown beside each tool. For example, loan estimates use a fixed interest rate and monthly payments;
                investment projections assume a constant return, not a forecast of market performance.
            </p>
            <p>
                Tax figures are specific to the year displayed. Salary estimates simplify state and local taxes, and do not model
                every credit, deduction, or payroll rule. State mortgage defaults are illustrative inputs, not current market surveys.
                Replace them with lender quotes, tax bills, and insurance estimates. Health tools provide general estimates and do not
                establish an individual diagnosis.
            </p>
            <p>
                Many calculator pages include a &ldquo;How this is calculated&rdquo; section with the formula, the meaning of each
                input, a worked example and the main limitations. How formulas are checked is described in the{" "}
                <Link href="/content-review-policy">content review policy</Link>.
            </p>
            <p>
                Guides identify the CalQuanta team as publisher and show publication dates. A separate update date appears when an
                article receives a substantive revision. How guides are written and corrected is described in the{" "}
                <Link href="/editorial-policy">editorial policy</Link>. Check the linked source and the tool&apos;s assumptions before
                using a result for a financial decision.
            </p>

            <h2 id="privacy">Your inputs and privacy</h2>
            <p>
                Calculations run in your browser; the numbers you type into a calculator are not sent to CalQuanta. The site does use
                Google Analytics to measure page visits, may show ads served by Google AdSense, and a few features store data in your
                own browser. The{" "}
                <Link href="/privacy-policy">privacy policy</Link> lists exactly what is collected and stored.
            </p>

            <h2 id="limits">Limits of the results</h2>
            <p>
                A calculator can only be as accurate as its inputs and assumptions. Read the{" "}
                <Link href="/disclaimer">disclaimer</Link> before relying on a result, and see the{" "}
                <Link href="/terms-of-service">terms of service</Link> for the conditions of use.
            </p>
        </InfoPage>
    );
}
