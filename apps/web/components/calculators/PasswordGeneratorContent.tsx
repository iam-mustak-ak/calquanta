import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@workspace/ui/components/accordion";

export function PasswordGeneratorContent() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
            <section className="space-y-6">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                    Secure Password Generator — Cryptographically Random
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        A strong, unique password is the first line of defense for every account you own.
                        Our password generator creates cryptographically secure random passwords using the
                        browser&apos;s built-in <code>crypto.getRandomValues()</code> API — the same
                        technology used by professional security software. No passwords are transmitted over
                        the network or logged anywhere; everything happens locally in your browser.
                    </p>
                    <p>
                        You can customize the character set (uppercase, lowercase, numbers, symbols), adjust
                        the length from 6 to 64 characters, and optionally exclude visually ambiguous
                        characters like <code>0</code> (zero) and <code>O</code> (capital O) that can cause
                        confusion when reading a password aloud or typing it manually.
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    What Makes a Password Strong?
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        Password strength is primarily determined by two factors: length and character
                        variety. A longer password with a greater variety of characters creates an
                        astronomically larger search space for attackers using brute-force methods.
                    </p>
                    <div className="grid md:grid-cols-3 gap-6 mt-6">
                        {[
                            {
                                level: "Weak",
                                example: "fluffy123",
                                color: "border-red-200 bg-red-50 dark:bg-red-900/10 dark:border-red-800",
                                labelColor: "text-red-600",
                                desc: "Short, dictionary words, no symbols. Crackable in seconds.",
                            },
                            {
                                level: "Strong",
                                example: "G7#mK2pQ",
                                color: "border-brand/20 bg-brand/5 dark:bg-brand/10",
                                labelColor: "text-brand",
                                desc: "12+ chars with mixed case, numbers, symbols. Hours to crack.",
                            },
                            {
                                level: "Very Strong",
                                example: "Xp!9mK#4Wq@3rZv",
                                color: "border-green-200 bg-green-50 dark:bg-green-900/10 dark:border-green-800",
                                labelColor: "text-green-600",
                                desc: "16+ chars with full character set. Effectively uncrackable.",
                            },
                        ].map((s) => (
                            <div key={s.level} className={`p-5 rounded-xl border ${s.color}`}>
                                <p className={`font-black text-lg mb-2 ${s.labelColor}`}>{s.level}</p>
                                <code className="text-xs font-mono text-slate-600 dark:text-slate-300 block mb-3 break-all">
                                    {s.example}
                                </code>
                                <p className="text-sm text-slate-500">{s.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Password Security Best Practices
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <ul className="list-disc pl-6 space-y-3">
                        <li>
                            <strong>Use a unique password for every account.</strong> If one site suffers a
                            data breach and you reuse passwords, attackers can use&nbsp;credential stuffing
                            to access your other accounts automatically.
                        </li>
                        <li>
                            <strong>Use a password manager.</strong> Tools like Bitwarden, 1Password, or
                            Dashlane securely store and autofill unique passwords so you never need to
                            remember them. Your master password is the only one you need to memorize.
                        </li>
                        <li>
                            <strong>Enable two-factor authentication (2FA).</strong> Even a strong password
                            can be phished. 2FA adds a second verification step that protects you even if
                            your password is compromised.
                        </li>
                        <li>
                            <strong>Aim for at least 16 characters.</strong> Modern GPU-based cracking rigs
                            can test billions of short passwords per second. Length is exponentially more
                            powerful than complexity alone.
                        </li>
                        <li>
                            <strong>Never share passwords.</strong> Even with people you trust. If a service
                            requires your password to be shared, use a temporary, throw-away credential.
                        </li>
                    </ul>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Frequently Asked Questions
                </h2>
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger>Is this password generator safe to use?</AccordionTrigger>
                        <AccordionContent>
                            Yes. All passwords are generated entirely on your device using the Web
                            Cryptography API&apos;s <code>crypto.getRandomValues()</code>. This is a
                            cryptographically secure pseudo-random number generator (CSPRNG) and is
                            suitable for generating cryptographic keys and passwords. No data is ever sent
                            to our servers.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>How long should my password be?</AccordionTrigger>
                        <AccordionContent>
                            Security experts and NIST guidelines recommend at least 12–16 characters for
                            general accounts, and 20+ characters for sensitive accounts like email, banking,
                            and password managers. If the service allows it, always go longer — an extra 4
                            characters multiplies the search space by millions.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger>What are ambiguous characters and should I exclude them?</AccordionTrigger>
                        <AccordionContent>
                            Ambiguous characters are those that look similar in many fonts: the number{" "}
                            <code>0</code> vs the letter <code>O</code>, the number <code>1</code> vs the
                            letter <code>l</code> (lowercase L) vs the letter <code>I</code> (uppercase i).
                            Excluding them is useful when you need to read and type a password manually. If
                            you are using a password manager to autofill, you do not need to exclude them.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                        <AccordionTrigger>Are passphrases better than random passwords?</AccordionTrigger>
                        <AccordionContent>
                            Passphrases (e.g., &quot;correct-horse-battery-staple&quot;) are excellent for passwords
                            you need to remember, as they are long (high entropy) while being human-readable.
                            Random character passwords generated by a tool like this offer similar or greater
                            security at shorter lengths, but are impractical to memorize — which is why a
                            password manager is recommended for both.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>
        </div>
    );
}
