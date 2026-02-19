import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Terms of Service | CalQuanta",
    description:
        "Read CalQuanta's Terms of Service. Understand the rules and regulations for using our financial calculators and tools.",
    openGraph: {
        title: "Terms of Service - CalQuanta",
        description:
            "Please read our Terms of Service carefully before using our website.",
        type: "website",
        url: "https://calquanta.com/terms-of-service",
    },
};

export default function TermsOfServicePage() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <Header />
            <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-12 md:py-20">
                <h1 className="text-3xl md:text-4xl font-extrabold mb-4 text-slate-900 dark:text-white">
                    Terms of Service
                </h1>
                <p
                    className="text-slate-500 dark:text-slate-400 mb-8"
                    suppressHydrationWarning
                >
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
                            1. Acceptance of Terms
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                            By accessing or using the CalQuanta website, you
                            agree to be bound by these Terms of Service and all
                            applicable laws and regulations. If you do not agree
                            with any of these terms, you are prohibited from
                            using or accessing this site.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl md:text-2xl font-bold mb-4 text-slate-900 dark:text-white">
                            2. Use License
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                            Permission is granted to temporarily download one
                            copy of the materials (information or software) on
                            CalQuanta&apos;s website for personal,
                            non-commercial transitory viewing only. This is the
                            grant of a license, not a transfer of title, and
                            under this license you may not:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-slate-600 dark:text-slate-300">
                            <li>modify or copy the materials;</li>
                            <li>
                                use the materials for any commercial purpose, or
                                for any public display (commercial or
                                non-commercial);
                            </li>
                            <li>
                                attempt to decompile or reverse engineer any
                                software contained on CalQuanta&apos;s website;
                            </li>
                            <li>
                                remove any copyright or other proprietary
                                notations from the materials; or
                            </li>
                            <li>
                                transfer the materials to another person or
                                &quot;mirror&quot; the materials on any other
                                server.
                            </li>
                        </ul>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mt-4">
                            This license shall automatically terminate if you
                            violate any of these restrictions and may be
                            terminated by CalQuanta at any time.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl md:text-2xl font-bold mb-4 text-slate-900 dark:text-white">
                            3. Disclaimer
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                            The materials on CalQuanta&apos;s website are
                            provided on an &apos;as is&apos; basis. CalQuanta
                            makes no warranties, expressed or implied, and
                            hereby disclaims and negates all other warranties
                            including, without limitation, implied warranties or
                            conditions of merchantability, fitness for a
                            particular purpose, or non-infringement of
                            intellectual property or other violation of rights.
                            <br />
                            <br />
                            Further, CalQuanta does not warrant or make any
                            representations concerning the accuracy, likely
                            results, or reliability of the use of the materials
                            on its website or otherwise relating to such
                            materials or on any sites linked to this site.
                            <br />
                            <br />
                            <strong>Financial Disclaimer:</strong> The
                            calculators and tools on this website are for
                            informational and educational purposes only. They do
                            not constitute financial advice. You should consult
                            with a qualified financial advisor before making any
                            financial decisions.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl md:text-2xl font-bold mb-4 text-slate-900 dark:text-white">
                            4. Limitations
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                            In no event shall CalQuanta or its suppliers be
                            liable for any damages (including, without
                            limitation, damages for loss of data or profit, or
                            due to business interruption) arising out of the use
                            or inability to use the materials on
                            CalQuanta&apos;s website, even if CalQuanta or a
                            CalQuanta authorized representative has been
                            notified orally or in writing of the possibility of
                            such damage.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl md:text-2xl font-bold mb-4 text-slate-900 dark:text-white">
                            5. Accuracy of Materials
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                            The materials appearing on CalQuanta&apos;s website
                            could include technical, typographical, or
                            photographic errors. CalQuanta does not warrant that
                            any of the materials on its website are accurate,
                            complete or current. CalQuanta may make changes to
                            the materials contained on its website at any time
                            without notice. However, CalQuanta does not make any
                            commitment to update the materials.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl md:text-2xl font-bold mb-4 text-slate-900 dark:text-white">
                            6. Links
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                            CalQuanta has not reviewed all of the sites linked
                            to its website and is not responsible for the
                            contents of any such linked site. The inclusion of
                            any link does not imply endorsement by CalQuanta of
                            the site. Use of any such linked website is at the
                            user&apos;s own risk.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl md:text-2xl font-bold mb-4 text-slate-900 dark:text-white">
                            7. Modifications
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                            CalQuanta may revise these terms of service for its
                            website at any time without notice. By using this
                            website you are agreeing to be bound by the then
                            current version of these terms of service.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl md:text-2xl font-bold mb-4 text-slate-900 dark:text-white">
                            8. Governing Law
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                            These terms and conditions are governed by and
                            construed in accordance with the laws of the State
                            of California and you irrevocably submit to the
                            exclusive jurisdiction of the courts in that State
                            or location.
                        </p>
                    </section>
                </div>
            </main>
            <Footer />
        </div>
    );
}
