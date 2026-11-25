import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

/**
 * Class merger for the CalQuanta design system.
 *
 * The default tailwind-merge cannot tell a custom font-size token (`text-cq-h2`)
 * from a colour token (`text-cq-text`) and would drop one of them. Registering
 * the token names keeps both, and still lets a later class override an earlier
 * one of the same kind.
 */
const twMergeCq = extendTailwindMerge({
  extend: {
    theme: {
      text: ["cq-display", "cq-h1", "cq-h2", "cq-h3", "cq-body-lg", "cq-body", "cq-small", "cq-label", "cq-input", "cq-button", "cq-caption"],
      shadow: ["cq-xs", "cq-sm", "cq-md"],
      radius: ["cq-sm", "cq-md", "cq-lg"],
      container: ["cq-sm", "cq-md", "cq-lg", "cq-xl"],
      font: ["cq-sans", "cq-mono"],
      ease: ["cq"],
    },
  },
})

export function cqCn(...inputs: ClassValue[]) {
  return twMergeCq(clsx(inputs))
}

/** Shared focus ring: visible on keyboard focus only, 2px blue outline offset from the element. */
export const cqFocusRing =
  "outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-cq-blue"
