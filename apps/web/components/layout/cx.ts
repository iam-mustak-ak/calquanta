/**
 * Minimal class joiner for the header's client components. They never pass
 * conflicting utilities, so they don't need tailwind-merge (cqCn), which keeps
 * that library out of every page's JavaScript.
 */
export function cx(...classes: (string | false | null | undefined)[]) {
    return classes.filter(Boolean).join(" ");
}
