export function BinaryConverterContent() {
    return (
        <div className="cq-content">
            <section className="space-y-6">
                <h2 className="cq-heading mb-4">
                    Understanding Binary
                </h2>
                <div className="cq-prose">
                    <p>
                        Binary is a base-2 number system that uses only two
                        symbols: 0 (zero) and 1 (one). It is the fundamental
                        language of computers, where 0 represents
                        &quot;off&quot; and 1 represents &quot;on&quot;.
                    </p>
                    <p>
                        <strong>Text to Binary:</strong> Computers store text as
                        numbers. Using ASCII or Unicode standards, each
                        character is assigned a unique number. For example, the
                        letter &apos;A&apos; is 65 in decimal, which is{" "}
                        <code>01000001</code> in 8-bit binary.
                    </p>
                    <p>
                        <strong>Number Systems:</strong> We commonly use Decimal
                        (base-10). Hexadecimal (base-16) is often used in
                        programming because it&apos;s a compact way to represent
                        binary data. Octal (base-8) uses digits 0-7 and is
                        historically significant in computing.
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="cq-heading mb-4">
                    Reference Table (ASCII)
                </h2>
                <div className="overflow-x-auto rounded-lg border border-cq-border">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-cq-bg-subtle border-b border-cq-border">
                            <tr>
                                <th className="px-6 py-4 font-bold text-cq-text">
                                    Character
                                </th>
                                <th className="px-6 py-4 font-bold text-cq-text">
                                    Decimal
                                </th>
                                <th className="px-6 py-4 font-bold text-cq-text">
                                    Binary
                                </th>
                                <th className="px-6 py-4 font-bold text-cq-text">
                                    Hex
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            <tr className="bg-white">
                                <td className="px-6 py-4 font-mono">A</td>
                                <td className="px-6 py-4 font-mono">65</td>
                                <td className="px-6 py-4 font-mono">
                                    01000001
                                </td>
                                <td className="px-6 py-4 font-mono">41</td>
                            </tr>
                            <tr className="bg-cq-bg-subtle/50">
                                <td className="px-6 py-4 font-mono">B</td>
                                <td className="px-6 py-4 font-mono">66</td>
                                <td className="px-6 py-4 font-mono">
                                    01000010
                                </td>
                                <td className="px-6 py-4 font-mono">42</td>
                            </tr>
                            <tr className="bg-white">
                                <td className="px-6 py-4 font-mono">C</td>
                                <td className="px-6 py-4 font-mono">67</td>
                                <td className="px-6 py-4 font-mono">
                                    01000011
                                </td>
                                <td className="px-6 py-4 font-mono">43</td>
                            </tr>
                            <tr className="bg-cq-bg-subtle/50">
                                <td className="px-6 py-4 font-mono">Space</td>
                                <td className="px-6 py-4 font-mono">32</td>
                                <td className="px-6 py-4 font-mono">
                                    00100000
                                </td>
                                <td className="px-6 py-4 font-mono">20</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="cq-heading mb-4">
                    Frequently Asked Questions
                </h2>
                <div className="content-faq w-full">
                    <details className="content-faq-item">
                        <summary className="content-faq-question">
                            How do you read Binary?
                        </summary>
                        <div className="content-faq-answer">
                            Binary is read from right to left, with each
                            position representing a power of 2. The rightmost
                            bit is 2^0 (1), the next is 2^1 (2), then 2^2 (4),
                            and so on. For example, <code>1011</code> = (1*8) + (0*4) +
                            (1*2) + (1*1) = 8 + 2 + 1 = 11.
                        </div>
                    </details>
                    <details className="content-faq-item">
                        <summary className="content-faq-question">
                            Why do computers use Binary?
                        </summary>
                        <div className="content-faq-answer">
                            Computers use binary because it&apos;s reliable and
                            simple to implement electronically. Transistors, the
                            building blocks of processors, have two distinct
                            states: on (conducting current) and off (blocking
                            current), perfectly matching the 1 and 0 of binary.
                        </div>
                    </details>
                    <details className="content-faq-item">
                        <summary className="content-faq-question">
                            What is a Bit vs Byte?
                        </summary>
                        <div className="content-faq-answer">
                            A <strong>bit</strong> is a single binary digit (0 or 1). A{" "}
                            <strong>byte</strong> is a group of 8 bits, enough to represent
                            256 different values (0-255). This is standard for
                            encoding a single character of text.
                        </div>
                    </details>
                </div>
            </section>
        </div>
    );
}
