import type { ReactNode } from "react";
import { getCalculationMethod } from "@/data/calculation-methods";

/**
 * "How it's calculated" section for a calculator page: formula, variables, a worked
 * example and assumptions. Content comes from data/calculation-methods.ts, where each
 * formula mirrors the calculator's own code and each worked example is produced by
 * calling that same code at build time. Renders nothing for calculators without an entry.
 */
export function CalculationMethod({ path }: { path: string }) {
    const method = getCalculationMethod(path);
    if (!method) return null;
    return (
        <section aria-labelledby="method-title" className="border-t border-cq-border bg-cq-bg py-12 font-cq-sans sm:py-16">
            <div className="mx-auto flex w-full max-w-cq-md flex-col gap-8 px-(--cq-gutter)">
                <div className="flex flex-col gap-3">
                    <h2 id="method-title" className="text-cq-h2 text-cq-text">
                        {method.title}
                    </h2>
                    <p className="text-cq-body text-cq-text-muted">{method.intro}</p>
                </div>

                <div className="flex flex-col gap-4">
                    <h3 className="text-cq-h3 text-cq-text">Formula</h3>
                    {method.formulas.map((formula) => (
                        <div key={formula.label} className="rounded-cq-md border border-cq-border bg-cq-bg-subtle p-4">
                            <p className="text-cq-caption font-semibold uppercase tracking-[0.06em] text-cq-text-muted">{formula.label}</p>
                            <p className="mt-1 overflow-x-auto font-cq-mono text-cq-body text-cq-navy">{formula.expression}</p>
                        </div>
                    ))}
                    {method.variables.length > 0 && (
                        <dl className="grid gap-x-4 gap-y-2 text-cq-small sm:grid-cols-[minmax(0,10rem)_1fr]">
                            {method.variables.map((v) => (
                                <div key={v.symbol} className="contents">
                                    <dt className="font-cq-mono font-semibold text-cq-text">{v.symbol}</dt>
                                    <dd className="text-cq-text-muted">{v.meaning}</dd>
                                </div>
                            ))}
                        </dl>
                    )}
                </div>

                <div className="flex flex-col gap-4 rounded-cq-lg border border-cq-blue/25 bg-cq-blue-subtle p-5 sm:p-6">
                    <h3 className="text-cq-h3 text-cq-text">Worked example</h3>
                    <p className="text-cq-body text-cq-text">{method.example.scenario}</p>
                    <ol className="flex list-decimal flex-col gap-2 pl-5 text-cq-body text-cq-text">
                        {method.example.steps.map((step, i) => (
                            <li key={i}>{step}</li>
                        ))}
                    </ol>
                    <p className="text-cq-body font-semibold text-cq-navy">{method.example.result}</p>
                </div>

                <div className="flex flex-col gap-3">
                    <h3 className="text-cq-h3 text-cq-text">Assumptions and limitations</h3>
                    <ul className="flex list-disc flex-col gap-2 pl-5 text-cq-body text-cq-text-muted">
                        {method.notes.map((note, i) => (
                            <li key={i}>{note as ReactNode}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
