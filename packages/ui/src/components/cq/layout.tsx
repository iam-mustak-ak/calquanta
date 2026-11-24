import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cqCn } from "@workspace/ui/lib/cq"

const containerVariants = cva("mx-auto w-full px-(--cq-gutter)", {
  variants: {
    size: {
      sm: "max-w-cq-sm", // prose / articles
      md: "max-w-cq-md", // single-column content
      lg: "max-w-cq-lg", // calculators, two-column
      xl: "max-w-cq-xl", // page chrome, directories
    },
  },
  defaultVariants: { size: "xl" },
})

/** Centred page container with responsive side gutters (16px on phones → 32px on desktop). */
function Container({
  className,
  size,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof containerVariants>) {
  return <div data-slot="cq-container" className={cqCn(containerVariants({ size }), className)} {...props} />
}

const sectionVariants = cva("py-(--cq-section-y)", {
  variants: {
    tone: {
      default: "bg-cq-bg",
      subtle: "bg-cq-bg-subtle",
      muted: "bg-cq-bg-muted",
    },
    spacing: {
      default: "",
      compact: "py-[calc(var(--cq-section-y)*0.6)]",
    },
  },
  defaultVariants: { tone: "default", spacing: "default" },
})

/** Vertical page section. Use `aria-labelledby` pointing at the section heading for landmarks. */
function Section({
  className,
  tone,
  spacing,
  ...props
}: React.ComponentProps<"section"> & VariantProps<typeof sectionVariants>) {
  return <section data-slot="cq-section" className={cqCn(sectionVariants({ tone, spacing }), className)} {...props} />
}

export { Container, Section, containerVariants, sectionVariants }
