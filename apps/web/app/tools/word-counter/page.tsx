import { CalculationMethod } from "@/components/tools/CalculationMethod";
import Link from "next/link";
import { WordCounter } from "@/components/calculators/WordCounter";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { generateToolPageJsonLd, getBaseSeoTags } from "@/data/seo";
import { toolsData } from "@/data/tools";

const path = "/tools/word-counter";
const tool = toolsData.find((entry) => entry.href === path);
export const metadata = getBaseSeoTags(tool);

const FAQS = [
    {
        question: "How does the word counter count words?",
        answer:
            "A word is a run of letters or numbers. Contractions such as “don't” and hyphenated compounds such as “well-known” count as one word. Punctuation, emoji and extra spaces are not counted as words. Languages written without spaces, such as Chinese and Japanese, are split using your browser's built-in word segmentation.",
    },
    {
        question: "Do spaces count as characters?",
        answer:
            "The Characters total includes spaces, tabs and line breaks. Characters (no spaces) removes all whitespace. An emoji or an accented letter counts as one character, the way a reader sees it.",
    },
    {
        question: "How is reading time calculated?",
        answer:
            "Reading time divides the word count by 238 words per minute, the average silent reading rate for adult non-fiction found in a 2019 meta-analysis by Marc Brysbaert. Speaking time uses 140 words per minute, a comfortable pace for a speech or presentation.",
    },
    {
        question: "How many words is a page?",
        answer:
            "About 500 words fill a single-spaced page and about 250 words fill a double-spaced page, using a 12-point font and 1-inch margins. Font, spacing and headings change the real total.",
    },
    {
        question: "Is my text saved or uploaded?",
        answer:
            "No. The counting runs in your browser. Your text is not sent to CalQuanta or stored, and it is cleared when you close or reload the page.",
    },
];

const WORD_GUIDES = [
    { use: "Tweet / X post", range: "Up to 280 characters" },
    { use: "Meta description", range: "About 150–160 characters" },
    { use: "College application essay", range: "250–650 words" },
    { use: "Blog post", range: "1,000–2,000 words" },
    { use: "Short story", range: "1,000–7,500 words" },
    { use: "Novel", range: "70,000–100,000 words" },
];

export default function WordCounterPage() {
    return (
        <div className="cq-page">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateToolPageJsonLd(tool)) }} />
            <Header />
            <main className="flex-1">
                <ToolBreadcrumbs path={path} title="Word Counter" />
                <WordCounter />
                <CalculationMethod path="/tools/word-counter" />

                <section className="cq-content">
                    <div className="space-y-4">
                        <h2 className="cq-heading">Free online word and character counter</h2>
                        <p>
                            Paste an essay, article, cover letter or social post into the box and the counts update as you type. Along with words and characters, the tool shows sentences, paragraphs, unique words, average word length, reading time and speaking time. The keyword density list shows the words you use most, which helps you avoid repetition and check SEO focus terms.
                        </p>
                        <p>
                            Use the character limit bars to fit a title tag, meta description, X post or SMS message before you publish.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="cq-heading">How to use the word counter</h2>
                        <ol className="list-decimal space-y-2 pl-6">
                            <li>Type in the text box, or paste text copied from Word, Google Docs or a web page.</li>
                            <li>Read the word, character, sentence and paragraph totals at the top.</li>
                            <li>Check the reading time, speaking time and keyword density in the side panels.</li>
                            <li>Use Copy to take your edited text elsewhere, or Clear to start again.</li>
                        </ol>
                    </div>

                    <div className="space-y-4">
                        <h2 className="cq-heading">Typical word counts by writing type</h2>
                        <p>These are common ranges, not rules. Always follow the limit set by your school, publisher or platform.</p>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead>
                                    <tr className="border-b border-slate-200 dark:border-slate-800">
                                        <th scope="col" className="py-2 pr-4 font-semibold">Writing type</th>
                                        <th scope="col" className="py-2 font-semibold">Typical length</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {WORD_GUIDES.map((row) => (
                                        <tr key={row.use} className="border-b border-slate-100 dark:border-slate-900">
                                            <td className="py-2 pr-4">{row.use}</td>
                                            <td className="py-2">{row.range}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h2 className="cq-heading">Word counter FAQ</h2>
                        <div className="space-y-3">
                            {FAQS.map((faq) => (
                                <details key={faq.question} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                                    <summary className="cursor-pointer font-semibold text-slate-900 dark:text-white">{faq.question}</summary>
                                    <p className="mt-2">{faq.answer}</p>
                                </details>
                            ))}
                        </div>
                        <p>
                            Students can pair this with the <Link className="text-brand underline" href="/tools/gpa-calculator">GPA Calculator</Link>. Writers planning a deadline can use the <Link className="text-brand underline" href="/tools/business-days-calculator">Business Days Calculator</Link>.
                        </p>
                    </div>
                </section>

                <RelatedTools currentPath={path} />
            </main>
            <Footer />
        </div>
    );
}
