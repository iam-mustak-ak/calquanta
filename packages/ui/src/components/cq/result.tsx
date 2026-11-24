import * as React from "react"

import { cqCn } from "@workspace/ui/lib/cq"

/**
 * Container for calculator output. By default it is a polite live region, so
 * screen readers announce updated results after the user changes an input.
 * Set `live={false}` for static examples or very large tables.
 */
function ResultCard({
  className,
  live = true,
  ...props
}: React.ComponentProps<"div"> & { live?: boolean }) {
  return (
    <div
      data-slot="cq-result-card"
      {...(live ? { role: "status", "aria-live": "polite" as const, "aria-atomic": true } : {})}
      className={cqCn(
        "flex flex-col gap-4 rounded-cq-lg border border-cq-blue/25 bg-cq-blue-subtle p-5 font-cq-sans text-cq-text sm:p-6",
        className,
      )}
      {...props}
    />
  )
}

/** The headline figure of a result (e.g. monthly payment). */
function ResultValue({
  label,
  value,
  note,
  className,
}: {
  label: React.ReactNode
  value: React.ReactNode
  note?: React.ReactNode
  className?: string
}) {
  return (
    <div data-slot="cq-result-value" className={cqCn("flex flex-col gap-1", className)}>
      <p className="text-cq-label text-cq-text-muted">{label}</p>
      <p className="break-words text-cq-h1 tabular-nums text-cq-navy">{value}</p>
      {note && <p className="text-cq-small text-cq-text-muted">{note}</p>}
    </div>
  )
}

/** Label/value pairs under a headline result. Renders a semantic description list. */
function StatList({
  items,
  className,
}: {
  items: { label: React.ReactNode; value: React.ReactNode; key?: string }[]
  className?: string
}) {
  return (
    <dl data-slot="cq-stat-list" className={cqCn("flex flex-col divide-y divide-cq-border text-cq-small", className)}>
      {items.map((item, index) => (
        <div key={item.key ?? (typeof item.label === "string" ? item.label : index)} className="flex items-baseline justify-between gap-4 py-2">
          <dt className="text-cq-text-muted">{item.label}</dt>
          <dd className="text-right font-semibold tabular-nums text-cq-text">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export { ResultCard, ResultValue, StatList }
