"use client";

import { mortgageFaqs } from "@/data/mortgage-faqs";
import { ChevronDown, ChevronUp } from "@/components/content-icons";
import { useState } from "react";

export function MortgageInfo() {
    return (
        <section className="max-w-4xl mx-auto px-6 py-16">
            <div className="mb-16">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
                    About This Tool
                </h2>
                <div className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-400">
                    <p className="leading-relaxed">
                        The CalQuanta Mortgage Calculator is a powerful
                        financial planning tool designed to help prospective
                        homeowners visualize their future mortgage payments.
                        Whether you&apos;re a first-time buyer or looking to
                        refinance, understanding your monthly financial
                        commitment is the first step toward smart homeownership.
                    </p>
                    <p className="mt-4 leading-relaxed">
                        This calculator breaks down your payment into its core
                        components: Principal, Interest, Taxes, and Insurance
                        (PITI). By adjusting variables like your down payment
                        amount or interest rate, you can instantly see how
                        different scenarios impact your budget and long-term
                        financial goals.
                    </p>
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">
                    Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                    {mortgageFaqs.map((faq, index) => (
                        <FAQItem
                            key={index}
                            question={faq.question}
                            answer={faq.answer}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-white dark:bg-slate-900/50">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-5 text-left font-bold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
            >
                <span>{question}</span>
                {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-slate-400" />
                ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400" />
                )}
            </button>
            {isOpen && (
                <div className="px-5 pb-5 pt-0 text-slate-600 dark:text-slate-400 text-sm leading-relaxed border-t border-slate-100 dark:border-slate-800/50 bg-slate-50/50 dark:bg-slate-800/20">
                    <div className="pt-4">{answer}</div>
                </div>
            )}
        </div>
    );
}
