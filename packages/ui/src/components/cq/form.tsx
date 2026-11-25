"use client"

import * as React from "react"

import { cqCn, cqFocusRing } from "@workspace/ui/lib/cq"

/* -------------------------------------------------------------------------- */
/* Field context: one <FormField> wires label, hint and error to its control  */
/* (id / htmlFor / aria-describedby / aria-invalid / required) so a control   */
/* can never end up without an accessible name.                               */
/* -------------------------------------------------------------------------- */

interface FieldContextValue {
  id: string
  describedBy?: string
  invalid: boolean
  required: boolean
}

const FieldContext = React.createContext<FieldContextValue | null>(null)

function useFieldProps<T extends { id?: string; "aria-describedby"?: string; "aria-invalid"?: React.AriaAttributes["aria-invalid"]; required?: boolean }>(
  props: T,
): T {
  const field = React.useContext(FieldContext)
  if (!field) return props
  const describedBy = [field.describedBy, props["aria-describedby"]].filter(Boolean).join(" ") || undefined
  return {
    ...props,
    id: props.id ?? field.id,
    "aria-describedby": describedBy,
    "aria-invalid": props["aria-invalid"] ?? (field.invalid || undefined),
    required: props.required ?? (field.required || undefined),
  }
}

const labelClass = "font-cq-sans text-cq-label text-cq-text"
const hintClass = "font-cq-sans text-cq-caption text-cq-text-muted"
const errorClass = "font-cq-sans text-cq-caption font-semibold text-cq-error"

/**
 * Labelled form field. Put exactly one control (TextInput, NumberInput, Select)
 * inside it. Include units in the label text ("Loan amount ($)") because
 * prefix/suffix adornments are decorative.
 */
function FormField({
  label,
  hint,
  error,
  required = false,
  id,
  className,
  children,
}: {
  label: React.ReactNode
  hint?: React.ReactNode
  error?: React.ReactNode
  required?: boolean
  id?: string
  className?: string
  children: React.ReactNode
}) {
  const autoId = React.useId()
  const controlId = id ?? `cq-field-${autoId}`
  const hintId = hint ? `${controlId}-hint` : undefined
  const errorId = error ? `${controlId}-error` : undefined
  const value = React.useMemo(
    () => ({ id: controlId, describedBy: [hintId, errorId].filter(Boolean).join(" ") || undefined, invalid: Boolean(error), required }),
    [controlId, hintId, errorId, error, required],
  )

  return (
    <div data-slot="cq-form-field" className={cqCn("flex min-w-0 flex-col gap-1.5", className)}>
      <label htmlFor={controlId} className={labelClass}>
        {label}
        {required && (
          <span className="text-cq-error" aria-hidden="true">
            {" "}*
          </span>
        )}
      </label>
      <FieldContext.Provider value={value}>{children}</FieldContext.Provider>
      {hint && (
        <p id={hintId} className={hintClass}>
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className={errorClass}>
          {error}
        </p>
      )}
    </div>
  )
}

const controlClass = cqCn(
  "block h-11 w-full min-w-0 rounded-cq-md border border-cq-border-strong bg-cq-bg px-3.5 font-cq-sans text-cq-input text-cq-text",
  "placeholder:text-cq-text-muted/80 transition-[border-color,box-shadow] duration-(--cq-duration-fast) ease-cq",
  "hover:border-cq-text-muted focus-visible:border-cq-blue",
  "aria-invalid:border-cq-error aria-invalid:focus-visible:outline-cq-error",
  "disabled:cursor-not-allowed disabled:bg-cq-bg-muted disabled:opacity-70",
  cqFocusRing,
  "focus-visible:outline-offset-0",
)

function Adornment({ children, side }: { children: React.ReactNode; side: "start" | "end" }) {
  return (
    <span
      aria-hidden="true"
      className={cqCn(
        "pointer-events-none absolute inset-y-0 flex items-center font-cq-sans text-cq-input text-cq-text-muted",
        side === "start" ? "left-3.5" : "right-3.5",
      )}
    >
      {children}
    </span>
  )
}

type InputProps = React.ComponentProps<"input"> & { prefix?: React.ReactNode; suffix?: React.ReactNode }

function withAdornments(input: React.ReactElement, prefix: React.ReactNode, suffix: React.ReactNode) {
  if (!prefix && !suffix) return input
  return (
    <div className="relative min-w-0">
      {prefix && <Adornment side="start">{prefix}</Adornment>}
      {input}
      {suffix && <Adornment side="end">{suffix}</Adornment>}
    </div>
  )
}

/** Single-line text input (text, email, url, date, time…). */
function TextInput({ className, prefix, suffix, type = "text", ...rest }: InputProps) {
  const props = useFieldProps(rest)
  return withAdornments(
    <input
      data-slot="cq-input"
      type={type}
      className={cqCn(controlClass, prefix ? "pl-8" : null, suffix ? "pr-10" : null, className)}
      {...props}
    />,
    prefix,
    suffix,
  )
}

/**
 * Numeric input. Keeps `type="number"` (what existing calculators use) with a
 * decimal keypad on mobile; values stay strings so calculators keep their own parsing.
 */
function NumberInput({ className, prefix, suffix, step = "any", inputMode = "decimal", ...rest }: Omit<InputProps, "type">) {
  const props = useFieldProps(rest)
  return withAdornments(
    <input
      data-slot="cq-number-input"
      type="number"
      step={step}
      inputMode={inputMode}
      className={cqCn(controlClass, "tabular-nums", prefix ? "pl-8" : null, suffix ? "pr-10" : null, className)}
      {...props}
    />,
    prefix,
    suffix,
  )
}

/** Native select (best keyboard, screen-reader and mobile support) with a styled chevron. */
function Select({ className, children, ...rest }: React.ComponentProps<"select">) {
  const props = useFieldProps(rest)
  return (
    <div className="relative min-w-0">
      <select data-slot="cq-select" className={cqCn(controlClass, "appearance-none pr-10", className)} {...props}>
        {children}
      </select>
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2 text-cq-text-muted"
      >
        <path d="M5.5 7.5 10 12l4.5-4.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  )
}

/** Multi-line text input (JSON, Markdown, word counter…). */
function TextArea({ className, ...rest }: React.ComponentProps<"textarea">) {
  const props = useFieldProps(rest)
  return (
    <textarea
      data-slot="cq-textarea"
      className={cqCn(controlClass, "h-auto min-h-32 py-3 leading-relaxed", className)}
      {...props}
    />
  )
}

/** Checkbox with its own label (not used inside FormField). */
function Checkbox({
  label,
  hint,
  className,
  id,
  ...props
}: Omit<React.ComponentProps<"input">, "type"> & { label: React.ReactNode; hint?: React.ReactNode }) {
  const autoId = React.useId()
  const controlId = id ?? `cq-check-${autoId}`
  const hintId = hint ? `${controlId}-hint` : undefined
  return (
    <div data-slot="cq-checkbox" className={cqCn("flex items-start gap-3", className)}>
      <input
        id={controlId}
        type="checkbox"
        aria-describedby={hintId}
        className={cqCn("mt-0.5 size-5 shrink-0 cursor-pointer rounded-cq-sm accent-cq-blue", cqFocusRing)}
        {...props}
      />
      <div className="flex flex-col gap-0.5">
        <label htmlFor={controlId} className="cursor-pointer font-cq-sans text-cq-body text-cq-text">
          {label}
        </label>
        {hint && (
          <p id={hintId} className={hintClass}>
            {hint}
          </p>
        )}
      </div>
    </div>
  )
}

interface ChoiceOption<T extends string> {
  value: T
  label: React.ReactNode
  hint?: React.ReactNode
  disabled?: boolean
}

/**
 * Radio choices in a fieldset/legend.
 * - `appearance="list"`: classic stacked radios (longer labels, hints).
 * - `appearance="segmented"`: compact button row (unit or mode switches).
 * Arrow keys move between options natively because they share a `name`.
 */
function RadioGroup<T extends string>({
  legend,
  name,
  value,
  onValueChange,
  options,
  appearance = "list",
  hint,
  className,
}: {
  legend: React.ReactNode
  name: string
  value: T
  onValueChange: (value: T) => void
  options: ChoiceOption<T>[]
  appearance?: "list" | "segmented"
  hint?: React.ReactNode
  className?: string
}) {
  const hintId = React.useId()
  return (
    <fieldset
      data-slot="cq-radio-group"
      aria-describedby={hint ? hintId : undefined}
      className={cqCn("flex min-w-0 flex-col gap-2", className)}
    >
      <legend className={cqCn(labelClass, "mb-1")}>{legend}</legend>
      {appearance === "segmented" ? (
        <div className="inline-flex w-fit max-w-full flex-wrap gap-1 rounded-cq-md border border-cq-border-strong bg-cq-bg-subtle p-1">
          {options.map((option) => {
            const checked = option.value === value
            return (
              <label
                key={option.value}
                className={cqCn(
                  "relative cursor-pointer rounded-[calc(var(--cq-radius-md)-3px)] px-3.5 py-2 font-cq-sans text-cq-small font-semibold transition-colors duration-(--cq-duration-fast) ease-cq",
                  "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-solid has-[:focus-visible]:outline-offset-1 has-[:focus-visible]:outline-cq-blue",
                  "has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50",
                  checked ? "bg-cq-blue text-cq-on-accent shadow-cq-xs" : "text-cq-text hover:bg-cq-bg-muted",
                )}
              >
                <input
                  type="radio"
                  name={name}
                  value={option.value}
                  checked={checked}
                  disabled={option.disabled}
                  onChange={() => onValueChange(option.value)}
                  className="sr-only"
                />
                {option.label}
              </label>
            )
          })}
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {options.map((option) => (
            <label key={option.value} className="flex cursor-pointer items-start gap-3 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50">
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={option.value === value}
                disabled={option.disabled}
                onChange={() => onValueChange(option.value)}
                className={cqCn("mt-0.5 size-5 shrink-0 cursor-pointer accent-cq-blue", cqFocusRing)}
              />
              <span className="flex flex-col gap-0.5">
                <span className="font-cq-sans text-cq-body text-cq-text">{option.label}</span>
                {option.hint && <span className={hintClass}>{option.hint}</span>}
              </span>
            </label>
          ))}
        </div>
      )}
      {hint && (
        <p id={hintId} className={hintClass}>
          {hint}
        </p>
      )}
    </fieldset>
  )
}

export { Checkbox, FormField, NumberInput, RadioGroup, Select, TextArea, TextInput }
export type { ChoiceOption }
