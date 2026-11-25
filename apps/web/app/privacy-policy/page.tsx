import { SOCIAL_IMAGE } from "@/data/seo";
import { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/layout/InfoPage";

export const metadata: Metadata = {
    title: "Privacy Policy",
    description:
        "What CalQuanta collects: calculator inputs stay in your browser; Google Analytics and AdSense use cookies, with opt-out links; some data is stored locally.",
    alternates: {
        canonical: "/privacy-policy",
    },
    openGraph: {
        images: [SOCIAL_IMAGE],
        title: "Privacy Policy - CalQuanta",
        description: "What CalQuanta collects, what stays in your browser, and which third-party services the site uses.",
        type: "website",
        url: "https://www.calquanta.com/privacy-policy",
    },
};

export default function PrivacyPolicyPage() {
    return (
        <InfoPage
            path="/privacy-policy"
            title="Privacy Policy"
            updated="2026-11-25"
            intro="This page describes what information CalQuanta handles when you use the site, based on how the site is built today."
        >
            <h2 id="calculator-inputs">Calculator inputs stay in your browser</h2>
            <p>
                Every calculator runs in your web browser. The values you enter (loan amounts, salaries, weights, dates, text you
                paste into the word counter, and so on) are processed on your device and are not sent to CalQuanta&apos;s servers.
                CalQuanta has no user accounts and does not ask for your name or email address.
            </p>

            <h2 id="analytics">Analytics</h2>
            <p>
                CalQuanta uses <strong>Google Analytics 4</strong>, provided by Google, to understand which pages are visited and how
                the site is used. Google Analytics sets cookies in your browser and receives information such as the pages you view,
                your approximate location derived from your IP address, your browser and device type, and the page that referred
                you. It does not receive the values you type into calculators. Google&apos;s handling of this data is described in{" "}
                <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">
                    How Google uses information from sites that use its services
                </a>
                .
            </p>
            <p>
                You can limit analytics by blocking cookies in your browser settings or by installing the{" "}
                <a href="https://tools.google.com/dlpage/gaoptout" rel="noopener">
                    Google Analytics opt-out browser add-on
                </a>
                .
            </p>

            <h2 id="advertising">Advertising</h2>
            <p>
                CalQuanta shows, or may show, advertisements served by <strong>Google AdSense</strong>. Ads help keep the calculators
                free. Advertising never receives the values you type into calculators.
            </p>
            <ul>
                <li>
                    Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or
                    other websites.
                </li>
                <li>
                    Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based on your visits to
                    this site and/or other sites on the internet.
                </li>
                <li>
                    You may opt out of personalised advertising by visiting{" "}
                    <a href="https://adssettings.google.com" rel="noopener">
                        Google Ads Settings
                    </a>
                    . You can also opt out of some third-party vendors&apos; use of cookies for personalised advertising at{" "}
                    <a href="https://www.aboutads.info/choices/" rel="noopener">
                        www.aboutads.info
                    </a>
                    {" "}or, in Europe,{" "}
                    <a href="https://www.youronlinechoices.eu/" rel="noopener">
                        www.youronlinechoices.eu
                    </a>
                    .
                </li>
                <li>
                    If you opt out, or if your browser blocks cookies, you may still see ads, but they will not be personalised.
                </li>
            </ul>
            <p>
                If you visit from the European Economic Area, the United Kingdom or Switzerland, you will be asked for your consent
                before cookies are used for personalised advertising, and you can change your choice at any time. More detail is
                in{" "}
                <a href="https://policies.google.com/technologies/ads" rel="noopener">
                    How Google uses cookies in advertising
                </a>
                .
            </p>

            <h2 id="stored-on-your-device">Data stored on your device</h2>
            <p>Some features save information in your own browser so it is still there next time. This data stays on your device:</p>
            <ul>
                <li>
                    <strong>Bookmarks.</strong> Calculators you bookmark are saved in your browser&apos;s storage under the key{" "}
                    <code>calquanta-bookmarks</code>.
                </li>
                <li>
                    <strong>Barcode generator.</strong> Custom label fields and saved inventory items are kept in your browser&apos;s
                    local storage (<code>calquanta-barcode-custom-fields</code> and <code>calquanta-barcode-inventory</code>).
                </li>
            </ul>
            <p>Clearing your browser&apos;s site data for calquanta.com removes this information.</p>

            <h2 id="third-party-services">Other third-party services</h2>
            <ul>
                <li>
                    <strong>Internet speed test.</strong> When you start a test on the{" "}
                    <Link href="/tools/internet-speed-test">internet speed test</Link> page, your browser downloads and uploads test
                    data directly to Cloudflare&apos;s speed test service. Cloudflare receives your IP address and connection
                    measurements as part of the test. Nothing is sent until you press the start button.
                </li>
                <li>
                    <strong>Hosting.</strong> Like any website, the servers that deliver CalQuanta&apos;s pages receive standard request
                    information (such as IP address, browser type and the page requested) in order to serve them.
                </li>
            </ul>
            <p>CalQuanta does not sell personal information.</p>

            <h2 id="links">Links to other websites</h2>
            <p>
                Guides link to sources such as government agencies. Those sites have their own privacy practices, which this policy
                does not cover.
            </p>

            <h2 id="changes">Changes to this policy</h2>
            <p>
                If the services the site uses change, this page will be updated and the &ldquo;Last updated&rdquo; date above will
                change. See the <Link href="/contact">contact page</Link> for how to reach CalQuanta.
            </p>
        </InfoPage>
    );
}
