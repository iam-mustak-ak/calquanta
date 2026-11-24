import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cqCn } from "@workspace/ui/lib/cq"

const cardVariants = cva("relative flex flex-col rounded-cq-lg border font-cq-sans text-cq-text", {
  variants: {
    variant: {
      default: "border-cq-border bg-cq-bg shadow-cq-xs",
      muted: "border-cq-border bg-cq-bg-subtle",
      // Whole card is clickable through a stretched <CardLink>; hover and keyboard focus are both visible.
      interactive:
        "border-cq-border bg-cq-bg shadow-cq-xs transition-[border-color,box-shadow] duration-(--cq-duration-base) ease-cq hover:border-cq-blue hover:shadow-cq-md focus-within:border-cq-blue focus-within:shadow-cq-md",
    },
    padding: {
      none: "",
      sm: "gap-3 p-4",
      md: "gap-4 p-5 sm:p-6",
      lg: "gap-5 p-6 sm:p-8",
    },
  },
  defaultVariants: { variant: "default", padding: "md" },
})

function Card({ className, variant, padding, ...props }: React.ComponentProps<"div"> & VariantProps<typeof cardVariants>) {
  return <div data-slot="cq-card" className={cqCn(cardVariants({ variant, padding }), className)} {...props} />
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="cq-card-header" className={cqCn("flex flex-col gap-1.5", className)} {...props} />
}

/** Card title. Choose the heading level that fits the page outline (default h3). */
function CardTitle({
  as: Tag = "h3",
  className,
  ...props
}: React.ComponentProps<"h3"> & { as?: "h2" | "h3" | "h4" | "p" }) {
  return <Tag data-slot="cq-card-title" className={cqCn("text-cq-h3 text-cq-text", className)} {...props} />
}

function CardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="cq-card-description" className={cqCn("text-cq-small text-cq-text-muted", className)} {...props} />
}

function CardBody({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="cq-card-body" className={cqCn("flex flex-col gap-3", className)} {...props} />
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="cq-card-footer" className={cqCn("mt-auto flex items-center gap-3 pt-2", className)} {...props} />
}

/**
 * Makes an `interactive` card fully clickable while keeping a single, descriptive
 * anchor for crawlers and screen readers. Pass a Next.js <Link> via `asChild` from
 * the app, or use as a plain <a>.
 */
function CardLink({ className, ...props }: React.ComponentProps<"a">) {
  return (
    <a
      data-slot="cq-card-link"
      className={cqCn(
        "outline-none after:absolute after:inset-0 after:rounded-cq-lg after:content-[''] focus-visible:underline",
        className,
      )}
      {...props}
    />
  )
}

/** Class string for the stretched-link pattern when the anchor is a framework component (e.g. next/link). */
const cardLinkClassName =
  "outline-none after:absolute after:inset-0 after:rounded-cq-lg after:content-[''] focus-visible:underline"

export { Card, CardBody, CardDescription, CardFooter, CardHeader, CardLink, CardTitle, cardLinkClassName, cardVariants }
