import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cqCn } from "@workspace/ui/lib/cq"

const badgeVariants = cva(
  "inline-flex w-fit items-center gap-1 rounded-cq-sm px-2 py-0.5 font-cq-sans text-cq-caption font-semibold whitespace-nowrap",
  {
    variants: {
      tone: {
        neutral: "bg-cq-bg-muted text-cq-text",
        blue: "bg-cq-blue-subtle text-cq-blue",
        teal: "bg-cq-teal-subtle text-cq-teal-strong",
        success: "bg-cq-success-bg text-cq-success",
        warning: "bg-cq-warning-bg text-cq-warning",
      },
    },
    defaultVariants: { tone: "neutral" },
  },
)

/** Short label such as a calculator category or "New". Text always carries the meaning, never colour alone. */
function Badge({ className, tone, ...props }: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span data-slot="cq-badge" className={cqCn(badgeVariants({ tone }), className)} {...props} />
}

export { Badge, badgeVariants }
