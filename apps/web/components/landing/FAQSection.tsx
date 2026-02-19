"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

export function FAQSection() {
    const faqs = [
        {
            question: "Are these financial calculators free to use?",
            answer: "Yes, all calculators on CalQuanta are completely free to use. You don't need to register or pay any subscription fees. We believe in making financial planning accessible to everyone.",
        },
        {
            question: "How accurate are the results?",
            answer: "Our calculators use standard industry formulas and are regularly tested against professional financial software. However, they are for estimation purposes only. We recommend consulting with a qualified financial advisor for definitive advice.",
        },
        {
            question: "Do you save my personal financial data?",
            answer: "No. We prioritize your privacy. All calculations are performed in your browser, and we do not store your personal financial inputs on our servers. Your data remains with you.",
        },
        {
            question: "Can I download or print the results?",
            answer: "Yes! Most of our calculators offer a print-friendly view. You can use your browser's print function to save the results as a PDF or print them for your records.",
        },
        {
            question: "Do I need to sign up to use the tools?",
            answer: "No account is required. You can start using any tool immediately. We designed CalQuanta to be a quick and hassle-free resource for your financial needs.",
        },
    ];

    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleAccordion = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-24 px-6 bg-white dark:bg-bg-dark">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-black text-[#0d141b] dark:text-white mb-4">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-[#4c739a] dark:text-slate-400">
                        Common questions about our financial tools and planning
                        resources.
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="border-b border-[#e7edf3] dark:border-white/10"
                        >
                            <button
                                onClick={() => toggleAccordion(index)}
                                className="w-full flex justify-between items-center py-4 text-left font-semibold text-lg text-[#0d141b] dark:text-gray-100 hover:text-brand transition-colors focus:outline-none"
                            >
                                <span>{faq.question}</span>
                                {openIndex === index ? (
                                    <ChevronUp className="w-5 h-5 text-brand" />
                                ) : (
                                    <ChevronDown className="w-5 h-5 text-gray-400" />
                                )}
                            </button>
                            <div
                                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                                    openIndex === index
                                        ? "max-h-96 opacity-100 pb-4"
                                        : "max-h-0 opacity-0"
                                }`}
                            >
                                <p className="text-[#4c739a] dark:text-slate-400 leading-relaxed">
                                    {faq.answer}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
