import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cqCn, cqFocusRing } from "@workspace/ui/lib/cq"

const cqButtonVariants = cva(
  [
    "inline-flex shrink-0 select-none items-center justify-center gap-2 whitespace-nowrap font-cq-sans text-cq-button",
    "rounded-cq-md border transition-[background-color,border-color,color,box-shadow] duration-(--cq-duration-fast) ease-cq",
    "disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    cqFocusRing,
  ],
  {
    variants: {
      variant: {
        primary: "border-cq-blue bg-cq-blue text-cq-on-accent shadow-cq-xs hover:border-cq-blue-hover hover:bg-cq-blue-hover",
        secondary: "border-cq-border-strong bg-cq-bg text-cq-text hover:border-cq-blue hover:text-cq-blue",
        subtle: "border-transparent bg-cq-blue-subtle text-cq-blue hover:bg-cq-bg-muted",
        ghost: "border-transparent bg-transparent text-cq-text hover:bg-cq-bg-muted",
        link: "h-auto border-transparent p-0 text-cq-blue underline underline-offset-4 hover:text-cq-blue-hover",
      },
      size: {
        sm: "h-9 px-3",
        md: "h-11 px-5", // 44px: comfortable touch target
        lg: "h-12 px-6 text-cq-body",
        icon: "size-11 p-0",
      },
    },
    compoundVariants: [{ variant: "link", className: "h-auto px-0" }],
    defaultVariants: { variant: "primary", size: "md" },
  },
)

/**
 * Design-system button. Use `asChild` to style a Next.js <Link> as a button
 * while keeping a real, crawlable <a href>.
 * Icon-only buttons (`size="icon"`) must have an `aria-label`.
 */
function CqButton({
  className,
  variant,
  size,
  asChild = false,
  type,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof cqButtonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button"
  return (
    <Comp
      data-slot="cq-button"
      data-variant={variant ?? "primary"}
      className={cqCn(cqButtonVariants({ variant, size }), className)}
      // Never submit a surrounding form by accident.
      type={asChild ? undefined : (type ?? "button")}
      {...props}
    />
  )
}

export { CqButton, cqButtonVariants }
