import { SOCIAL_IMAGE } from "@/data/seo";
import { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/layout/InfoPage";

export const metadata: Metadata = {
    title: "Terms of Service",
    description:
        "The conditions for using CalQuanta's free calculators and guides, including permitted use, the limits of the results, and liability.",
    alternates: {
        canonical: "/terms-of-service",
    },
    openGraph: {
        images: [SOCIAL_IMAGE],
        title: "Terms of Service - CalQuanta",
        description: "The conditions for using CalQuanta's calculators and guides.",
        type: "website",
        url: "https://www.calquanta.com/terms-of-service",
    },
};

// Wording restructured in Phase 5; the clauses are the same as the March 20, 2026 version.
// The governing-law sentence is flagged for owner and legal review in CALQUANTA-PHASE-5-REPORT.md.
export default function TermsOfServicePage() {
    return (
        <InfoPage
            path="/terms-of-service"
            title="Terms of Service"
            updated="2026-11-25"
            intro="These terms apply to your use of calquanta.com, its calculators and its guides."
        >
            <h2 id="acceptance">1. Acceptance of these terms</h2>
            <p>
                By using CalQuanta you agree to these Terms of Service. The site provides calculators and educational content. Please
                also read the <Link href="/privacy-policy">Privacy Policy</Link>, which explains what information the site handles.
            </p>

            <h2 id="not-professional-advice">2. Not professional advice</h2>
            <p>
                CalQuanta provides mathematical tools for informational and educational purposes only. It is a software service, not a
                professional consultancy.
            </p>
            <ul>
                <li>
                    <strong>Finance:</strong> calculators and guides do not constitute financial, tax or investment advice. Consult a
                    qualified financial professional before making decisions.
                </li>
                <li>
                    <strong>Health:</strong> metrics such as BMI or calorie targets come from general formulas and do not replace
                    medical advice from a physician.
                </li>
                <li>
                    <strong>Technology:</strong> network, subnet and similar tools are aids. Verify mission-critical configurations
                    independently.
                </li>
            </ul>
            <p>
                The <Link href="/disclaimer">disclaimer</Link> describes the limits of calculator results in more detail.
            </p>

            <h2 id="use-of-the-site">3. Use of the site</h2>
            <p>You may use the calculators for personal or professional analysis. You may not:</p>
            <ul>
                <li>scrape or mass-extract data from the calculators by automated means;</li>
                <li>attempt to reverse engineer CalQuanta&apos;s calculation logic; or</li>
                <li>redistribute the tools for commercial gain without written consent.</li>
            </ul>

            <h2 id="liability">4. Limitation of liability</h2>
            <p>
                In no event shall CalQuanta, its contributors, or its parent entity be liable for any damages (including, without
                limitation, financial loss, health complications, or data loss) arising out of the use or inability to use the tools
                provided on this site. You use the results at your own risk and are responsible for checking them before relying on
                them.
            </p>

            <h2 id="law-and-changes">5. Governing law and changes</h2>
            <p>
                These terms are governed by the laws of the State of California. CalQuanta may modify these terms at any time; the
                &ldquo;Last updated&rdquo; date above shows when they last changed. Continued use of the site after a change
                constitutes acceptance of the updated terms.
            </p>
        </InfoPage>
    );
}
