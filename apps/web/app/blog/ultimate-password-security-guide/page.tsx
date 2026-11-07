import { ArticleDetails } from "@/components/tools/ArticleDetails";
import { getArticleDates } from "@/data/seo";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import {
    AlertTriangle,
    ChevronRight,
    Eye,
    KeyRound,
    Lock,
    Server,
    Shield,
    ShieldCheck,
} from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "The Ultimate Password Security Guide: How to Create Unbreakable Passwords",
    description:
        "Learn what makes a password strong, how modern hashing and brute-force attacks work, why password managers are essential, and how to generate cryptographically secure passwords.",
    keywords: [
        "password security guide",
        "how to create strong passwords",
        "password generator guide",
        "secure password tips",
        "brute force attacks explained",
        "password manager benefits",
        "cryptographic random passwords",
        "password entropy",
    ],
    alternates: {
        canonical: "/blog/ultimate-password-security-guide",
    },
    openGraph: {
        title: "The Ultimate Password Security Guide | CalQuanta",
        description:
            "Stop using weak passwords. Learn the science of password strength and generate cryptographically secure credentials.",
        type: "article",
        url: "https://www.calquanta.com/blog/ultimate-password-security-guide",
    },
};

export default function PasswordSecurityBlog() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline:
            "The Ultimate Password Security Guide: How to Create Unbreakable Passwords",
        description:
            "A deep dive into password entropy, brute-force attack fundamentals, and best practices for digital security.",
        author: {
            "@type": "Organization",
            name: "CalQuanta Security Team",
        },
        ...getArticleDates("ultimate-password-security-guide"),
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": "https://www.calquanta.com/blog/ultimate-password-security-guide",
        },
    };

    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />
            <main className="flex-1">
                
                <article className="max-w-4xl mx-auto px-6 py-16 md:py-24">
                    {/* Hero */}
                    <header className="mb-12 text-center">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 text-green-600 dark:text-green-400 text-sm font-bold mb-6 uppercase tracking-wider">
                            <Shield className="w-4 h-4" /> Cybersecurity &
                            Privacy
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white mb-8 leading-tight tracking-tighter text-balance">
                            Your Password is{" "}
                            <span className="text-green-500">Weaker</span> Than
                            You Think
                        </h1>
                        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed font-medium">
                            A modern GPU cluster can test{" "}
                            <strong>350 billion passwords per second</strong>.
                            &quot;Fluffy123!&quot; wouldn&apos;t last a
                            millisecond. Here&apos;s what separates a crackable
                            password from an unbreakable one.
                        </p>
                    </header>

                    <div className="prose prose-lg dark:prose-invert mx-auto max-w-none">
                        {/* Intro */}
                        <section className="space-y-6">
                            <p className="lead border-l-4 border-green-500 pl-6 italic">
                                &quot;The weakest link in any security system is
                                the human who chose the password. Make that link
                                irrelevant — use a generator and a
                                manager.&quot;
                            </p>
                            <p>
                                Every account you have is protected by a string
                                of characters — often chosen by a tired human
                                who picked something memorable. Attackers know
                                this, and they exploit it systematically. Our{" "}
                                <Link
                                    href="/tools/password-generator"
                                    className="text-brand font-bold hover:underline"
                                >
                                    Password Generator
                                </Link>{" "}
                                uses the browser&apos;s cryptographic API to
                                create passwords that are mathematically
                                resistant to attack. This guide explains why
                                that matters.
                            </p>
                        </section>

                        {/* Section 1 — How attacks work */}
                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <AlertTriangle className="text-green-500 w-8 h-8" />{" "}
                                1. How Hackers Actually Crack Passwords
                            </h2>
                            <p>
                                There is a common misconception that hackers
                                type guesses manually. In reality, they use
                                automated tools running on GPU clusters
                                optimized for hash computation. Here are the
                                three main attack vectors:
                            </p>
                            <div className="space-y-4 my-8">
                                {[
                                    {
                                        title: "Dictionary Attack",
                                        icon: "📖",
                                        desc: "A pre-compiled list of common passwords (rockyou.txt contains 14 million) is tried sequentially. If your password appears on any leaked list, it is cracked in milliseconds. 'password123', 'iloveyou', 'letmein' are all on these lists.",
                                        danger: "Very High",
                                        dangerColor: "bg-red-500",
                                    },
                                    {
                                        title: "Brute-Force Attack",
                                        icon: "⚡",
                                        desc: "Every possible character combination is tried. An 8-character all-lowercase password has 26⁸ = 208 billion combinations — crackable in under a minute with modern hardware. An 16-character mixed-set password has 100¹⁶ combinations — billions of years.",
                                        danger: "Length-Dependent",
                                        dangerColor: "bg-amber-500",
                                    },
                                    {
                                        title: "Credential Stuffing",
                                        icon: "🔁",
                                        desc: "Using a username/password pair leaked from one breach to log into other services. If you reuse passwords, a breach of one low-security site gives attackers access to your email, banking, and social accounts.",
                                        danger: "High (if reusing)",
                                        dangerColor: "bg-orange-500",
                                    },
                                ].map((attack) => (
                                    <div
                                        key={attack.title}
                                        className="p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800"
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="text-3xl">
                                                {attack.icon}
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center gap-3 mb-2">
                                                    <h4 className="font-bold text-lg">
                                                        {attack.title}
                                                    </h4>
                                                    <span
                                                        className={`text-xs text-white font-bold px-2 py-0.5 rounded-full ${attack.dangerColor}`}
                                                    >
                                                        {attack.danger}
                                                    </span>
                                                </div>
                                                <p className="text-sm text-slate-600 dark:text-slate-400">
                                                    {attack.desc}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Section 2 — Entropy */}
                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <Lock className="text-green-500 w-8 h-8" /> 2.
                                Password Entropy: The Math of Strength
                            </h2>
                            <p>
                                Password strength is measured in{" "}
                                <strong>bits of entropy</strong>. Entropy
                                quantifies how many guesses an attacker must
                                make on average to crack a password. The formula
                                is:
                            </p>
                            <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 my-8 font-mono text-center">
                                <div className="text-sm opacity-50 mb-2 uppercase tracking-widest font-sans font-bold">
                                    Entropy Formula
                                </div>
                                <div className="text-2xl font-black text-green-500">
                                    H = L × log₂(N)
                                </div>
                                <div className="text-sm text-slate-500 mt-3 font-sans">
                                    H = entropy in bits · L = password length ·
                                    N = character set size
                                </div>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm border-collapse">
                                    <thead>
                                        <tr className="bg-slate-100 dark:bg-slate-800">
                                            <th className="text-left p-3 font-bold rounded-tl-xl">
                                                Password Type
                                            </th>
                                            <th className="text-center p-3 font-bold">
                                                Length
                                            </th>
                                            <th className="text-center p-3 font-bold">
                                                Charset (N)
                                            </th>
                                            <th className="text-center p-3 font-bold">
                                                Entropy
                                            </th>
                                            <th className="text-center p-3 font-bold rounded-tr-xl">
                                                Time to Crack
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {[
                                            {
                                                t: "all lowercase",
                                                l: 8,
                                                n: 26,
                                                e: "37.6 bits",
                                                c: "< 1 second",
                                                cr: "text-red-500",
                                            },
                                            {
                                                t: "lowercase + numbers",
                                                l: 10,
                                                n: 36,
                                                e: "51.7 bits",
                                                c: "~3 hours",
                                                cr: "text-amber-500",
                                            },
                                            {
                                                t: "mixed case + numbers",
                                                l: 12,
                                                n: 62,
                                                e: "71.5 bits",
                                                c: "~2 years",
                                                cr: "text-brand",
                                            },
                                            {
                                                t: "full charset",
                                                l: 16,
                                                n: 95,
                                                e: "105 bits",
                                                c: "Trillions of years",
                                                cr: "text-green-600 font-bold",
                                            },
                                        ].map((row, i) => (
                                            <tr
                                                key={i}
                                                className="border-b border-slate-100 dark:border-slate-800"
                                            >
                                                <td className="p-3 font-mono text-xs">
                                                    {row.t}
                                                </td>
                                                <td className="p-3 text-center">
                                                    {row.l}
                                                </td>
                                                <td className="p-3 text-center">
                                                    {row.n}
                                                </td>
                                                <td className="p-3 text-center font-mono font-bold">
                                                    {row.e}
                                                </td>
                                                <td
                                                    className={`p-3 text-center ${row.cr}`}
                                                >
                                                    {row.c}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <p>
                                Our{" "}
                                <Link
                                    href="/tools/password-generator"
                                    className="text-brand font-bold hover:underline"
                                >
                                    Password Generator
                                </Link>{" "}
                                defaults to 16 characters with the full charset
                                — landing firmly in the &quot;trillions of
                                years&quot; category.
                            </p>
                        </section>

                        {/* Section 3 — crypto.getRandomValues */}
                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <ShieldCheck className="text-green-500 w-8 h-8" />{" "}
                                3. Why &quot;Random&quot; Isn&apos;t Always
                                Random
                            </h2>
                            <p>
                                Many password generators online use{" "}
                                <code>Math.random()</code> — JavaScript&apos;s
                                built-in pseudo-random number generator (PRNG).
                                PRNGs are seeded from a small initial value,
                                making their output theoretically predictable by
                                a sophisticated attacker.
                            </p>
                            <p>
                                Our generator uses{" "}
                                <code>crypto.getRandomValues()</code> — the{" "}
                                <strong>
                                    Web Cryptography API&apos;s CSPRNG
                                </strong>{" "}
                                (Cryptographically Secure Pseudo-Random Number
                                Generator). It draws from your operating
                                system&apos;s entropy pool (hardware events,
                                thermal noise, etc.), making the output
                                statistically indistinguishable from true
                                randomness.
                            </p>
                            <div className="bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800 rounded-2xl p-8">
                                <div className="flex items-start gap-4">
                                    <ShieldCheck className="w-8 h-8 text-green-600 shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-bold text-green-700 dark:text-green-400 text-lg mb-2">
                                            100% Client-Side Generation
                                        </h4>
                                        <p className="text-sm text-slate-600 dark:text-slate-400">
                                            All passwords generated by our tool
                                            are created entirely in your
                                            browser. No data is sent to our
                                            servers. No passwords are logged,
                                            stored, or transmitted over the
                                            network. You can verify this by
                                            going offline before using the tool
                                            — it works without any network
                                            connection.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Section 4 — Password managers */}
                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <Server className="text-green-500 w-8 h-8" />{" "}
                                4. The Case for Password Managers
                            </h2>
                            <p>
                                A 16-character cryptographically random password
                                is impossible to memorize. And you need a
                                different one for every account. This is exactly
                                what password managers solve — they remember
                                everything so you only need to remember one
                                strong master password.
                            </p>
                            <div className="grid md:grid-cols-3 gap-6 my-8">
                                {[
                                    {
                                        name: "Bitwarden",
                                        badge: "Free & Open Source",
                                        bc: "bg-indigo-500",
                                        desc: "Self-hostable, fully audited, zero-knowledge architecture. The best overall choice for most users.",
                                    },
                                    {
                                        name: "1Password",
                                        badge: "Best for Teams",
                                        bc: "bg-brand",
                                        desc: "Traveler Mode hides sensitive vaults at border crossings. Outstanding family and team plans.",
                                    },
                                    {
                                        name: "Dashlane",
                                        badge: "Best UX",
                                        bc: "bg-green-600",
                                        desc: "Built-in VPN, dark web monitoring, and the most polished interface of any password manager.",
                                    },
                                ].map((pm) => (
                                    <div
                                        key={pm.name}
                                        className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800"
                                    >
                                        <span
                                            className={`text-xs text-white font-bold px-2 py-1 rounded-full ${pm.bc}`}
                                        >
                                            {pm.badge}
                                        </span>
                                        <h4 className="font-black text-lg mt-3 mb-2">
                                            {pm.name}
                                        </h4>
                                        <p className="text-sm text-slate-500">
                                            {pm.desc}
                                        </p>
                                    </div>
                                ))}
                            </div>
                            <p>
                                Once you store all your passwords in a manager,
                                enable{" "}
                                <strong>two-factor authentication (2FA)</strong>{" "}
                                everywhere possible. Even if an attacker obtains
                                your password from a breach, 2FA renders it
                                useless without your second factor.
                            </p>
                        </section>

                        {/* Section 5 — Passphrases */}
                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <Eye className="text-green-500 w-8 h-8" /> 5.
                                Passphrases: The Human-Friendly Alternative
                            </h2>
                            <p>
                                For passwords you must memorize (like your
                                password manager master password), the Diceware
                                passphrase method is ideal. Coined by the EFF, a
                                Diceware passphrase chains 4–6 random common
                                words:{" "}
                                <code>correct-horse-battery-staple</code>.
                            </p>
                            <p>
                                A 5-word passphrase drawn from a 7,776-word
                                wordlist has{" "}
                                <strong>~64.6 bits of entropy</strong> — better
                                than most complex passwords — but is trivially
                                easy to memorize. The randomness of word
                                selection is crucial; never create a passphrase
                                from a meaningful phrase or lyric.
                            </p>
                            <p>
                                Use our{" "}
                                <Link
                                    href="/tools/password-generator"
                                    className="text-brand font-bold hover:underline"
                                >
                                    Password Generator
                                </Link>{" "}
                                for all accounts stored in your manager. Reserve
                                the passphrase method only for your master
                                password and your device encryption keys.
                            </p>
                        </section>

                        {/* CTA */}
                        <section className="mt-16 bg-slate-900 text-white rounded-3xl p-10 relative overflow-hidden border border-green-500/20 shadow-2xl shadow-green-500/10">
                            <div className="absolute inset-0 bg-linear-to-br from-green-500/5 to-transparent pointer-events-none" />
                            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                                <div className="flex-1">
                                    <h2 className="text-3xl font-black mb-4">
                                        Generate a Secure Password Now
                                    </h2>
                                    <p className="text-lg opacity-80 mb-6 leading-relaxed">
                                        Cryptographically random, fully
                                        client-side, zero network requests. Five
                                        strong passwords in one click.
                                    </p>
                                    <div className="flex flex-col sm:flex-row gap-4">
                                        <Link
                                            href="/tools/password-generator"
                                            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-green-500 hover:bg-green-400 text-white font-black rounded-2xl transition-all active:scale-95 shadow-xl shadow-green-500/20"
                                        >
                                            Generate Password{" "}
                                            <ChevronRight className="w-5 h-5" />
                                        </Link>
                                        <Link
                                            href="/tools"
                                            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-black rounded-2xl transition-all active:scale-95 border border-white/10"
                                        >
                                            All Tools{" "}
                                            <KeyRound className="w-5 h-5" />
                                        </Link>
                                    </div>
                                </div>
                                <div className="hidden lg:flex w-40 h-40 rounded-full border-4 border-green-500/30 items-center justify-center">
                                    <ShieldCheck className="w-16 h-16 text-green-500" />
                                </div>
                            </div>
                        </section>

                        {/* Conclusion */}
                        <section className="mt-16 space-y-6 pb-10">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white">
                                Conclusion: Security Through Better Defaults
                            </h2>
                            <p>
                                The vast majority of successful account
                                compromises happen not through sophisticated
                                hacking, but through predictable human
                                behaviour. Changing two habits eliminates most
                                risk: use a password generator for every account
                                and store them in a password manager.
                            </p>
                            <p>
                                For more technology and security guides, visit
                                the{" "}
                                <Link
                                    href="/blog"
                                    className="text-brand font-bold hover:underline"
                                >
                                    CalQuanta Blog
                                </Link>
                                . Start with our{" "}
                                <Link
                                    href="/tools/password-generator"
                                    className="text-brand font-bold hover:underline"
                                >
                                    free Password Generator
                                </Link>{" "}
                                — the most important tool you&apos;ll use today.
                            </p>
                        </section>
                    </div>

                    {/* Author */}
                    <footer className="mt-20 pt-10 border-t border-slate-200 dark:border-slate-800">
                        <div className="flex items-center gap-6">
                            <div className="w-20 h-20 rounded-3xl bg-linear-to-br from-green-500 to-teal-700 flex items-center justify-center text-white shadow-lg shadow-green-500/20">
                                <Shield className="w-10 h-10" />
                            </div>
                            <div>
                                <h4 className="font-black text-slate-900 dark:text-white text-lg">
                                    Written by CalQuanta Security Team
                                </h4>
                                <p className="text-slate-500 max-w-sm">
                                    Helping everyday users build strong digital
                                    security habits through education and better
                                    tools.
                                </p>
                            </div>
                        </div>
                    </footer>
                <ArticleDetails slug="ultimate-password-security-guide" />
                    </article>
                
            </main>
            <Footer />
        </div>
    );
}
