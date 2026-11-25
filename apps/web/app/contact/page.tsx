import { SOCIAL_IMAGE } from "@/data/seo";
import { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/layout/InfoPage";

export const metadata: Metadata = {
    title: "Contact",
    description:
        "How to reach CalQuanta. A direct contact channel is not available yet; this page will list it when it is.",
    alternates: { canonical: "/contact" },
    openGraph: {
        images: [SOCIAL_IMAGE],
        title: "Contact - CalQuanta",
        description: "How to reach CalQuanta.",
        type: "website",
        url: "https://www.calquanta.com/contact",
    },
};

// Phase 5: the site has no working contact channel yet (calquanta.com has no mail records). By the owner's decision this
// page says so plainly instead of listing an address that cannot receive mail. Add the real channel here when it exists.
export default function ContactPage() {
    return (
        <InfoPage
            path="/contact"
            title="Contact"
            updated="2026-11-25"
            intro="CalQuanta does not have a direct contact channel, such as an email address or contact form, at the moment. When one is set up, it will be listed on this page."
        >
            <h2 id="until-then">Until then</h2>
            <ul>
                <li>
                    If a result looks wrong, the <strong>How this is calculated</strong> section on most calculator pages shows the
                    formula, a worked example and the assumptions, which usually explains the difference.
                </li>
                <li>
                    The <Link href="/content-review-policy">content review policy</Link> explains how calculations are checked, and the{" "}
                    <Link href="/editorial-policy">editorial policy</Link> explains how guides are written and corrected.
                </li>
                <li>
                    For questions about data, the <Link href="/privacy-policy">privacy policy</Link> lists everything the site
                    collects and stores.
                </li>
            </ul>
        </InfoPage>
    );
}
