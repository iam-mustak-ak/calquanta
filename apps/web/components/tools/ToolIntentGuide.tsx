import { getToolSearchIntent } from "@/data/search-intent";

export function ToolIntentGuide({ path }: { path: string }) {
  const intent = getToolSearchIntent(path);
  if (!intent) return null;
  return (
    <section className="mb-10 space-y-4" aria-label="Using this tool">
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
        {intent.question}
      </h2>
      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
        {intent.answer}
      </p>
      <a
        href="#calculator"
        className="inline-block text-brand font-semibold underline underline-offset-4"
      >
        Try this tool
      </a>
    </section>
  );
}
