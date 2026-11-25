export function GpaCalculatorContent() {
    return (
        <div className="cq-content">
            <section className="space-y-6">
                <h2 className="cq-heading mb-4">
                    GPA Calculator — Weighted Grade Point Average
                </h2>
                <div className="cq-prose">
                    <p>
                        Grade Point Average (GPA) is the standard measure of academic performance used by
                        colleges, universities, and employers worldwide. Our GPA calculator computes your
                        cumulative weighted GPA by taking into account both the grade you earned in each
                        course and the number of credit hours that course is worth — giving a more accurate
                        picture of your overall academic standing than a simple average.
                    </p>
                    <p>
                        This tool supports three common grading scales: the traditional 4.0 scale used by
                        most US institutions, the 4.33 scale used by some universities that award A+ grades
                        additional weight, and a raw percentage scale for international students or
                        institutions that grade out of 100. If your school uses a different system, such as a
                        5.0 scale, choose <strong>Custom</strong> to set the maximum GPA and the points for each
                        grade yourself.
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="cq-heading mb-4">
                    How GPA is Calculated
                </h2>
                <div className="cq-prose">
                    <p>
                        Your cumulative GPA is a credit-weighted average. The formula is:
                    </p>
                    <div className="cq-callout my-4 font-mono text-center text-lg">
                        GPA = Σ(Grade Points × Credits) ÷ Σ(Total Credits)
                    </div>
                    <p>
                        A 3-credit course with an A (4.0) contributes 12 quality points. A 4-credit course
                        with a B (3.0) contributes 12 quality points as well — but takes up more credits.
                        This is why a high-credit course has more impact on your GPA than a 1-credit lab.
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="cq-heading mb-4">
                    Letter Grade to GPA Conversion Table (4.0 Scale)
                </h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm border-collapse">
                        <thead>
                            <tr className="bg-cq-bg-subtle">
                                {["Letter Grade", "Percentage", "GPA (4.0)", "GPA (4.33)"].map((h) => (
                                    <th key={h} className="px-4 py-3 text-left font-bold text-cq-text-muted border border-cq-border">
                                        {h}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {[
                                ["A+", "97–100%", "4.0", "4.33"],
                                ["A", "93–96%", "4.0", "4.0"],
                                ["A-", "90–92%", "3.7", "3.67"],
                                ["B+", "87–89%", "3.3", "3.33"],
                                ["B", "83–86%", "3.0", "3.0"],
                                ["B-", "80–82%", "2.7", "2.67"],
                                ["C+", "77–79%", "2.3", "2.33"],
                                ["C", "73–76%", "2.0", "2.0"],
                                ["C-", "70–72%", "1.7", "1.67"],
                                ["D", "60–69%", "1.0", "1.0"],
                                ["F", "< 60%", "0.0", "0.0"],
                            ].map((row, i) => (
                                <tr key={i} className="border-b border-slate-50 hover:bg-cq-bg-subtle/50">
                                    {row.map((cell, j) => (
                                        <td key={j} className="px-4 py-2.5 border border-cq-border font-medium">
                                            {cell}
                                        </td>
                                    ))}
                                </tr>
                            ))}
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
                        <summary className="content-faq-question">What GPA do I need for graduate school?</summary>
                        <div className="content-faq-answer">
                            Most graduate programs look for a minimum GPA of 3.0 on a 4.0 scale, though
                            competitive programs at top universities may expect 3.5 or higher. Professional
                            schools (law, medical) often require 3.5+. Keep in mind that GPA is just one
                            factor — research experience, test scores, and letters of recommendation also
                            weigh heavily.
                        </div>
                    </details>
                    <details className="content-faq-item">
                        <summary className="content-faq-question">Does an A+ affect your GPA on a 4.0 scale?</summary>
                        <div className="content-faq-answer">
                            On the standard 4.0 scale, an A+ is worth 4.0 — the same as a regular A. The
                            4.33 scale affords A+ a value of 4.33, rewarding exceptional performance. Which
                            scale your institution uses depends on their policy. Our calculator supports both.
                        </div>
                    </details>
                    <details className="content-faq-item">
                        <summary className="content-faq-question">How can I raise my GPA?</summary>
                        <div className="content-faq-answer">
                            Your GPA changes slowly because it is a cumulative weighted average. The most
                            impactful strategy is to focus on high-credit courses, as those contribute more
                            quality points. If your school allows grade replacement or academic renewal,
                            retaking a course where you did poorly can help. Maintaining consistent A/B
                            grades semester over semester is the most reliable long-term strategy.
                        </div>
                    </details>
                    <details className="content-faq-item">
                        <summary className="content-faq-question">What is the difference between GPA and CGPA?</summary>
                        <div className="content-faq-answer">
                            GPA (Grade Point Average) typically refers to your average for a single semester,
                            while CGPA (Cumulative GPA) is the overall average across all semesters completed
                            to date. Employers and graduate schools almost always look at your CGPA, which is
                            what our calculator computes when you add courses from multiple terms.
                        </div>
                    </details>
                </div>
            </section>
        </div>
    );
}
