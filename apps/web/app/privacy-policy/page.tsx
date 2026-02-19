import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Privacy Policy | CalQuanta",
    description:
        "Learn how CalQuanta collects, uses, and protects your personal information. Read our Privacy Policy.",
    openGraph: {
        title: "Privacy Policy - CalQuanta",
        description:
            "We are committed to protecting your privacy. Read our detailed Privacy Policy.",
        type: "website",
        url: "https://calquanta.com/privacy-policy",
    },
};

export default function PrivacyPolicyPage() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <Header />
            <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-12 md:py-20">
                <h1 className="text-3xl md:text-4xl font-extrabold mb-4 text-slate-900 dark:text-white">
                    Privacy Policy
                </h1>
                <p className="text-slate-500 dark:text-slate-400 mb-8">
                    Last Updated:{" "}
                    {new Date().toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                    })}
                </p>

                <div className="prose prose-slate dark:prose-invert max-w-none space-y-8">
                    <section>
                        <h2 className="text-xl md:text-2xl font-bold mb-4 text-slate-900 dark:text-white">
                            1. Introduction
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                            Welcome to CalQuanta. We respect your privacy and
                            are committed to protecting your personal data. This
                            privacy policy will inform you as to how we look
                            after your personal data when you visit our website
                            (regardless of where you visit it from) and tell you
                            about your privacy rights and how the law protects
                            you.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl md:text-2xl font-bold mb-4 text-slate-900 dark:text-white">
                            2. Information We Collect
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                            We may collect, use, store and transfer different
                            kinds of personal data about you which we have
                            grouped together follows:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-slate-600 dark:text-slate-300">
                            <li>
                                <strong>Identity Data:</strong> Includes first
                                name, last name, username or similar identifier.
                            </li>
                            <li>
                                <strong>Contact Data:</strong> Includes email
                                address and telephone number.
                            </li>
                            <li>
                                <strong>Technical Data:</strong> Includes
                                internet protocol (IP) address, your login data,
                                browser type and version, time zone setting and
                                location, browser plug-in types and versions,
                                operating system and platform and other
                                technology on the devices you use to access this
                                website.
                            </li>
                            <li>
                                <strong>Usage Data:</strong> Includes
                                information about how you use our website,
                                products and services.
                            </li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl md:text-2xl font-bold mb-4 text-slate-900 dark:text-white">
                            3. How We Use Your Information
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                            We will only use your personal data when the law
                            allows us to. Most commonly, we will use your
                            personal data in the following circumstances:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-slate-600 dark:text-slate-300">
                            <li>
                                Where we need to perform the contract we are
                                about to enter into or have entered into with
                                you.
                            </li>
                            <li>
                                Where it is necessary for our legitimate
                                interests (or those of a third party) and your
                                interests and fundamental rights do not override
                                those interests.
                            </li>
                            <li>
                                Where we need to comply with a legal or
                                regulatory obligation.
                            </li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl md:text-2xl font-bold mb-4 text-slate-900 dark:text-white">
                            4. Cookies and Tracking Technologies
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                            We use cookies and similar tracking technologies to
                            track the activity on our Service and hold certain
                            information. Cookies are files with small amount of
                            data which may include an anonymous unique
                            identifier.
                        </p>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                            We may use third-party services, such as Google
                            AdSense, which use cookies to serve ads based on a
                            user&apos;s prior visits to our website or other
                            websites. Google&apos;s use of advertising cookies
                            enables it and its partners to serve ads to our
                            users based on their visit to our sites and/or other
                            sites on the Internet. Users may opt out of
                            personalized advertising by visiting Ads Settings.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl md:text-2xl font-bold mb-4 text-slate-900 dark:text-white">
                            5. Third-Party Links
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                            This website may include links to third-party
                            websites, plug-ins and applications. Clicking on
                            those links or enabling those connections may allow
                            third parties to collect or share data about you. We
                            do not control these third-party websites and are
                            not responsible for their privacy statements. When
                            you leave our website, we encourage you to read the
                            privacy policy of every website you visit.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl md:text-2xl font-bold mb-4 text-slate-900 dark:text-white">
                            6. Data Security
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                            We have put in place appropriate security measures
                            to prevent your personal data from being
                            accidentally lost, used or accessed in an
                            unauthorized way, altered or disclosed. In addition,
                            we limit access to your personal data to those
                            employees, agents, contractors and other third
                            parties who have a business need to know.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl md:text-2xl font-bold mb-4 text-slate-900 dark:text-white">
                            7. Your Legal Rights
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                            Under certain circumstances, you have rights under
                            data protection laws in relation to your personal
                            data, including the right to:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-slate-600 dark:text-slate-300">
                            <li>Request access to your personal data.</li>
                            <li>Request correction of your personal data.</li>
                            <li>Request erasure of your personal data.</li>
                            <li>Object to processing of your personal data.</li>
                            <li>
                                Request restriction of processing your personal
                                data.
                            </li>
                            <li>Request transfer of your personal data.</li>
                            <li>Right to withdraw consent.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl md:text-2xl font-bold mb-4 text-slate-900 dark:text-white">
                            8. Contact Us
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                            If you have any questions about this privacy policy
                            or our privacy practices, please contact us at:
                            <br />
                            <br />
                            <strong>Email:</strong> support@calquanta.com
                        </p>
                    </section>
                </div>
            </main>
            <Footer />
        </div>
    );
}
