import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cqCn } from "@workspace/ui/lib/cq"

const calloutVariants = cva(
  "flex flex-col gap-1 rounded-cq-md border border-l-4 px-4 py-3 font-cq-sans text-cq-small text-cq-text",
  {
    variants: {
      tone: {
        info: "border-cq-border border-l-cq-blue bg-cq-blue-subtle",
        note: "border-cq-border border-l-cq-teal bg-cq-bg-subtle",
        success: "border-cq-border border-l-cq-success bg-cq-success-bg",
        warning: "border-cq-border border-l-cq-warning bg-cq-warning-bg",
        error: "border-cq-border border-l-cq-error bg-cq-error-bg",
      },
    },
    defaultVariants: { tone: "info" },
  },
)

const titleTone = {
  info: "text-cq-blue",
  note: "text-cq-teal-strong",
  success: "text-cq-success",
  warning: "text-cq-warning",
  error: "text-cq-error",
} as const

/**
 * Highlighted note: methodology assumptions, finance/health limitations, tips.
 * The title states the meaning in words ("Important", "Assumption"), so colour is
 * never the only signal. Use role="alert" only for errors that appear after input.
 */
function Callout({
  className,
  tone,
  title,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & VariantProps<typeof calloutVariants> & { title?: React.ReactNode }) {
  return (
    <div data-slot="cq-callout" className={cqCn(calloutVariants({ tone }), className)} {...props}>
      {title && <p className={cqCn("font-semibold", titleTone[tone ?? "info"])}>{title}</p>}
      <div className="leading-relaxed [&_a]:text-cq-blue [&_a]:underline">{children}</div>
    </div>
  )
}

export { Callout, calloutVariants }
