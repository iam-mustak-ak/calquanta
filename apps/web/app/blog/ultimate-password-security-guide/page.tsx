import { SOCIAL_IMAGE } from "@/data/seo";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import {
    ChevronRight,
    KeyRound,
    ShieldCheck,
} from "@/components/content-icons";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "How to Create Strong Passwords: Security Guide",
    description:
        "What makes a password strong, how brute-force attacks and hashing work, why password managers help, and how to generate secure passwords.",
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
        images: [SOCIAL_IMAGE],
        title: "The Ultimate Password Security Guide | CalQuanta",
        description:
            "Stop using weak passwords. Learn the science of password strength and generate cryptographically secure credentials.",
        type: "article",
        url: "https://www.calquanta.com/blog/ultimate-password-security-guide",
    },
};

const TOC = [
    {
        id: "how-hackers-actually-crack-passwords",
        label: "1. How Hackers Actually Crack Passwords"
    },
    {
        id: "password-entropy-the-math-of-strength",
        label: "2. Password Entropy: The Math of Strength"
    },
    {
        id: "why-random-isn-t-always-random",
        label: "3. Why \"Random\" Isn't Always Random"
    },
    {
        id: "the-case-for-password-managers",
        label: "4. The Case for Password Managers"
    },
    {
        id: "passphrases-the-human-friendly-alternative",
        label: "5. Passphrases: The Human-Friendly Alternative"
    },
    {
        id: "generate-a-secure-password-now",
        label: "Generate a Secure Password Now"
    },
    {
        id: "conclusion-security-through-better-defaults",
        label: "Conclusion: Security Through Better Defaults"
    }
];

export default function PasswordSecurityBlog() {

    return (
        <ArticleLayout slug="ultimate-password-security-guide" title="Your Password is Weaker Than You Think" intro={<>A modern GPU cluster can test <strong>350 billion passwords per second</strong>. &quot;Fluffy123!&quot; wouldn&apos;t last a millisecond. Here&apos;s what separates a crackable password from an unbreakable one.</>} toc={TOC}>

                    <div className="-lg">
                        {/* Intro */}
                        <section className="space-y-6">
                            <p className="lead border-l-4 border-green-500 italic">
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
                                    className="cq-text-link"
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
                            <h2 id="how-hackers-actually-crack-passwords">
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
                                        className="cq-callout"
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="text-3xl">
                                                {attack.icon}
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center gap-3 mb-2">
                                                    <h3>
                                                        {attack.title}
                                                    </h3>
                                                    <span
                                                        className={`text-xs text-white font-bold px-2 py-0.5 rounded-full ${attack.dangerColor}`}
                                                    >
                                                        {attack.danger}
                                                    </span>
                                                </div>
                                                <p>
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
                            <h2 id="password-entropy-the-math-of-strength">
2.
                                Password Entropy: The Math of Strength
</h2>
                            <p>
                                Password strength is measured in{" "}
                                <strong>bits of entropy</strong>. Entropy
                                quantifies how many guesses an attacker must
                                make on average to crack a password. The formula
                                is:
                            </p>
                            <div className="cq-callout my-8 font-mono text-center">
                                <div className="text-sm opacity-50 mb-2 uppercase tracking-widest font-sans font-bold">
                                    Entropy Formula
                                </div>
                                <div className="text-2xl font-black text-green-700">
                                    H = L × log₂(N)
                                </div>
                                <div className="text-sm text-cq-text-muted mt-3 font-sans">
                                    H = entropy in bits · L = password length ·
                                    N = character set size
                                </div>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm border-collapse">
                                    <thead>
                                        <tr className="bg-cq-bg-subtle">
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
                                                cr: "text-red-700",
                                            },
                                            {
                                                t: "lowercase + numbers",
                                                l: 10,
                                                n: 36,
                                                e: "51.7 bits",
                                                c: "~3 hours",
                                                cr: "text-amber-700",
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
                                                cr: "text-green-700 font-bold",
                                            },
                                        ].map((row, i) => (
                                            <tr
                                                key={i}
                                                className="border-b border-cq-border"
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
                                    className="cq-text-link"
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
                            <h2 id="why-random-isn-t-always-random">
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
                            <div className="bg-green-50 border border-green-200 rounded-cq-lg p-8">
                                <div className="flex items-start gap-4">
                                    <ShieldCheck className="w-8 h-8 text-green-700 shrink-0 mt-1" />
                                    <div>
                                        <h3 className="text-green-700">
                                            100% Client-Side Generation
                                        </h3>
                                        <p>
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
                            <h2 id="the-case-for-password-managers">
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
                                        className="cq-callout"
                                    >
                                        <span
                                            className={`text-xs text-white font-bold px-2 py-1 rounded-full ${pm.bc}`}
                                        >
                                            {pm.badge}
                                        </span>
                                        <h3>
                                            {pm.name}
                                        </h3>
                                        <p>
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
                            <h2 id="passphrases-the-human-friendly-alternative">
5.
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
                                    className="cq-text-link"
                                >
                                    Password Generator
                                </Link>{" "}
                                for all accounts stored in your manager. Reserve
                                the passphrase method only for your master
                                password and your device encryption keys.
                            </p>
                        </section>

                        {/* CTA */}
                        <section className="cq-callout-accent mt-16">
                            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                                <div className="flex-1">
                                    <h2 id="generate-a-secure-password-now">
Generate a Secure Password Now
</h2>
                                    <p className="opacity-80 mb-6">
                                        Cryptographically random, fully
                                        client-side, zero network requests. Five
                                        strong passwords in one click.
                                    </p>
                                    <div className="flex flex-col sm:flex-row gap-4">
                                        <Link
                                            href="/tools/password-generator"
                                            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-green-500 hover:bg-green-400 text-cq-text font-black rounded-cq-lg transition-all active:scale-95"
                                        >
                                            Generate Password{" "}
                                            <ChevronRight className="w-5 h-5" />
                                        </Link>
                                        <Link
                                            href="/tools"
                                            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-cq-bg hover:bg-white/20 text-cq-text font-black rounded-cq-lg transition-all active:scale-95 border border-cq-blue/15"
                                        >
                                            All Tools{" "}
                                            <KeyRound className="w-5 h-5" />
                                        </Link>
                                    </div>
                                </div>
                                <div className="hidden lg:flex w-40 h-40 rounded-full border-4 border-green-500/30 items-center justify-center">
                                    <ShieldCheck className="w-16 h-16 text-green-700" />
                                </div>
                            </div>
                        </section>

                        {/* Conclusion */}
                        <section className="mt-16 space-y-6 pb-10">
                            <h2 id="conclusion-security-through-better-defaults">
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
                                    className="cq-text-link"
                                >
                                    CalQuanta Blog
                                </Link>
                                . Start with our{" "}
                                <Link
                                    href="/tools/password-generator"
                                    className="cq-text-link"
                                >
                                    free Password Generator
                                </Link>{" "}
                                — the most important tool you&apos;ll use today.
                            </p>
                        </section>
                    </div>

                    {/* Author */}
                    
        </ArticleLayout>
    );
}
