import { getToolSearchIntent } from "@/data/search-intent";

/** Task-specific question and answer for a calculator (the visible question is checked by test:seo). */
export function ToolIntentGuide({ path }: { path: string }) {
  const intent = getToolSearchIntent(path);
  if (!intent) return null;
  return (
    <section className="mb-12 flex flex-col gap-3" aria-label="Using this tool">
      <h2 className="text-cq-h2 text-cq-text">{intent.question}</h2>
      <p className="max-w-3xl text-cq-body text-cq-text-muted">{intent.answer}</p>
      <a href="#calculator" className="cq-text-action w-fit text-cq-body">
        Back to the calculator
      </a>
    </section>
  );
}
