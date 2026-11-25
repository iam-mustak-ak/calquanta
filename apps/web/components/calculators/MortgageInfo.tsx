"use client";

import { mortgageFaqs } from "@/data/mortgage-faqs";
import { ChevronDown, ChevronUp } from "@/components/content-icons";
import { useState } from "react";

export function MortgageInfo() {
    return (
        <section className="max-w-4xl mx-auto px-6 py-16">
            <div className="mb-16">
                <h2 className="cq-heading mb-4">
                    About This Tool
                </h2>
                <div className="cq-prose text-cq-text-muted">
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
                <h2 className="cq-heading mb-4">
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
        <div className="cq-tool-tile overflow-hidden">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-5 text-left font-bold text-cq-text hover:bg-cq-bg-subtle transition-colors"
            >
                <span>{question}</span>
                {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-cq-text-muted" />
                ) : (
                    <ChevronDown className="w-5 h-5 text-cq-text-muted" />
                )}
            </button>
            {isOpen && (
                <div className="px-5 pb-5 pt-0 text-cq-text-muted text-sm leading-relaxed border-t border-cq-border bg-cq-bg-subtle/50">
                    <div className="pt-4">{answer}</div>
                </div>
            )}
        </div>
    );
}
