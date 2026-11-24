import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cqCn } from "@workspace/ui/lib/cq"

const headingVariants = cva("font-cq-sans text-cq-text text-balance", {
  variants: {
    size: {
      display: "text-cq-display",
      h1: "text-cq-h1",
      h2: "text-cq-h2",
      h3: "text-cq-h3",
    },
  },
  defaultVariants: { size: "h2" },
})

type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6"

/**
 * Heading with the semantic level (`as`) decoupled from the visual size, so the
 * document outline stays correct (one h1 per page, no skipped levels) whatever
 * the design calls for.
 */
function Heading({
  as: Tag = "h2",
  size,
  className,
  ...props
}: React.ComponentProps<"h2"> & VariantProps<typeof headingVariants> & { as?: HeadingLevel }) {
  const visualSize = size ?? (Tag === "h1" ? "h1" : Tag === "h2" ? "h2" : "h3")
  return <Tag data-slot="cq-heading" className={cqCn(headingVariants({ size: visualSize }), className)} {...props} />
}

const textVariants = cva("font-cq-sans", {
  variants: {
    size: {
      lg: "text-cq-body-lg",
      md: "text-cq-body",
      sm: "text-cq-small",
      caption: "text-cq-caption",
    },
    tone: {
      default: "text-cq-text",
      muted: "text-cq-text-muted",
    },
  },
  defaultVariants: { size: "md", tone: "default" },
})

/** Body copy. Renders a <p> by default; use `as="span"`/`"div"` when nesting requires it. */
function Text({
  as: Tag = "p",
  size,
  tone,
  className,
  ...props
}: React.ComponentProps<"p"> & VariantProps<typeof textVariants> & { as?: "p" | "span" | "div" }) {
  return <Tag data-slot="cq-text" className={cqCn(textVariants({ size, tone }), className)} {...props} />
}

/** Small uppercase label above a heading (rendered as text, never as a heading element). */
function Eyebrow({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="cq-eyebrow"
      className={cqCn("font-cq-sans text-cq-caption font-semibold uppercase tracking-[0.08em] text-cq-teal-strong", className)}
      {...props}
    />
  )
}

export { Eyebrow, Heading, Text, headingVariants, textVariants }
