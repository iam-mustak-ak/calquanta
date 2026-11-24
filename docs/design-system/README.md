# CalQuanta Design System

Phase 1 of the redesign (see `docs/audit/CALQUANTA-PHASE-0-AUDIT.md`). The tokens and primitives below sit **alongside** the existing styles. No existing page uses them yet, and the Phase 1 non-regression check confirmed that every existing page renders the same markup as before.

- **Tokens:** `packages/ui/src/styles/tokens.css`, imported by `packages/ui/src/styles/globals.css`.
- **Components:** `packages/ui/src/components/cq/*`, imported as `@workspace/ui/components/cq/<file>`.
- **Class merging:** `packages/ui/src/lib/cq.ts` exports `cqCn`. Use it instead of `cn` with `cq-*` classes (see [Class merging](#class-merging)).
- **Live preview:** `/design-system`. It works only under `next dev`, returns 404 in production, is noindex, and is not in the sitemap.

## Principles

1. **Additive and namespaced.** Every token is `--cq-*` and every utility is `*-cq-*`. The legacy shadcn tokens (`--primary`, `--border`, …), `--brand`, and the `.cq-page` / `.cq-content` classes in `apps/web/app/content.css` are untouched. Pages move over one at a time in Phases 2–5.
2. **Accessible by construction.**
   - Text colours meet WCAG AA (4.5:1). Control outlines meet 3:1 (WCAG 1.4.11).
   - Every control in a `FormField` gets its label, hint and error wired automatically.
   - Focus is always visible, and colour is never the only signal.
3. **Restrained.** One typeface, three radii, three soft shadows, short transitions that switch off under `prefers-reduced-motion`. No gradients or glass effects.
4. **Semantic over visual.** A heading's level (`as`) is chosen separately from its size, so the document outline stays correct.

## Colour

| Token | Utility | Value | Contrast | Use |
|---|---|---|---|---|
| `--cq-navy` | `*-cq-navy` | `#172D65` | 13.13:1 | Headings with emphasis, footer, result figures |
| `--cq-blue` | `*-cq-blue` | `#3159A5` | 6.77:1 | Primary buttons, links, focus ring |
| `--cq-blue-hover` | `*-cq-blue-hover` | `#27488A` | 8.82:1 | Hover/pressed state of blue |
| `--cq-blue-subtle` | `*-cq-blue-subtle` | `#EEF3FB` | blue text on it: 6.07:1 | Result panels, info callouts |
| `--cq-teal` | `*-cq-teal` | `#2EAAA9` | **2.82:1 (not for text)** | Decorative: rules, icons, chart series |
| `--cq-teal-strong` | `*-cq-teal-strong` | `#177372` | 5.63:1 | Teal when it carries text (eyebrows, badges) |
| `--cq-teal-subtle` | `*-cq-teal-subtle` | `#E8F6F6` | | Teal badge background |
| `--cq-bg` | `bg-cq-bg` | `#FFFFFF` | | Page background |
| `--cq-bg-subtle` | `bg-cq-bg-subtle` | `#F7F9FC` | | Alternating sections, muted cards |
| `--cq-bg-muted` | `bg-cq-bg-muted` | `#EEF2F7` | | Hover fills, disabled inputs |
| `--cq-text` | `text-cq-text` | `#172033` | 16.27:1 | Body and headings |
| `--cq-text-muted` | `text-cq-text-muted` | `#5E6A7D` | 5.48:1 (4.87:1 on bg-muted) | Secondary text. The spec's `#687386` was darkened so it stays above 4.5:1 on every surface |
| `--cq-border` | `border-cq-border` | `#E6EAF0` | | Decorative dividers, card outlines |
| `--cq-border-strong` | `border-cq-border-strong` | `#8A94A6` | 3.06:1 | Form control outlines |
| `--cq-success` / `-bg` | | `#15803D` / `#ECFDF3` | 5.02:1 / 4.76:1 | Success text / surface |
| `--cq-warning` / `-bg` | | `#B45309` / `#FFFAEB` | 5.02:1 / 4.81:1 | Warnings, finance/health caveats |
| `--cq-error` / `-bg` | | `#B42318` / `#FEF3F2` | 6.57:1 / 6.05:1 | Validation errors |

The existing `--brand` (`#137fec`) is only 3.98:1 on white, which fails AA. It will be retired as pages migrate.

## Typography

- **Typeface:** Inter, loaded with `next/font/google` in `apps/web/app/layout.tsx` as `--font-inter` and exposed as `font-cq-sans`.
  - It is loaded with `preload: false`, so the file downloads only on pages that render `font-cq-sans`. Existing pages are unaffected.
  - In Phase 7, once all pages use it, Manrope and both Geist faces can be removed (three families down to one).
  - The fallback stack is the system UI fonts.
- **Scale:** fluid `clamp()` sizes, from 375px phones to wide desktops. Line height, tracking and weight are built into each utility.

| Utility | Size (mobile → desktop) | Line height | Weight | Use |
|---|---|---|---|---|
| `text-cq-display` | 36 → 60px | 1.05 | 700 | Homepage hero |
| `text-cq-h1` | 32 → 48px | 1.1 | 700 | Page titles, headline results |
| `text-cq-h2` | 24 → 32px | 1.2 | 650 | Section headings |
| `text-cq-h3` | 19 → 22px | 1.3 | 600 | Card titles, sub-sections |
| `text-cq-body-lg` | 18px | 1.7 | | Intros, lead paragraphs |
| `text-cq-body` | 16px | 1.65 | | Body copy |
| `text-cq-small` | 14px | 1.5 | | Secondary copy, stat lists |
| `text-cq-label` | 14px | 1.4 | 600 | Form labels |
| `text-cq-input` | 16px | 1.5 | | Inputs (16px or more prevents iOS zoom on focus) |
| `text-cq-button` | 15px | 1.25 | 600 | Buttons |
| `text-cq-caption` | 13px | 1.45 | | Metadata, hints, badges |

## Spacing, layout, radius, shadow, motion

- **Spacing:** Tailwind's 4px scale (`p-4` = 16px), plus two fluid layout tokens:
  - `--cq-gutter`: 16px on phones, rising to 32px on desktop.
  - `--cq-section-y`: 48px, rising to 96px.
- **Containers:**

  | Utility | Width | Use |
  |---|---|---|
  | `max-w-cq-sm` | 672px | Prose |
  | `max-w-cq-md` | 896px | Single-column content |
  | `max-w-cq-lg` | 1152px | Calculators |
  | `max-w-cq-xl` | 1280px | Page chrome, directories |

- **Radius:**

  | Utility | Size | Use |
  |---|---|---|
  | `rounded-cq-sm` | 6px | Badges |
  | `rounded-cq-md` | 10px | Inputs, buttons |
  | `rounded-cq-lg` | 14px | Cards |

  There is intentionally nothing larger.
- **Shadow:** `shadow-cq-xs`, `-sm`, `-md`, all low-opacity navy.
- **Motion:**
  - `duration-(--cq-duration-fast)` is 120ms and `duration-(--cq-duration-base)` is 180ms, both with `ease-cq`.
  - Both durations become 0ms under `prefers-reduced-motion: reduce`.

## Components

All components accept `className`, which is merged with `cqCn`.

| Component | File | Notes |
|---|---|---|
| `Container` | `cq/layout` | `size`: `sm`, `md`, `lg`, `xl`. Responsive gutters |
| `Section` | `cq/layout` | `tone`: `default`, `subtle`, `muted`. `spacing`: `default`, `compact`. Pair with `aria-labelledby` |
| `Heading` | `cq/typography` | `as` (h1–h6) is independent of `size` (`display`, `h1`, `h2`, `h3`) |
| `Text` | `cq/typography` | `size`: `lg`, `md`, `sm`, `caption`. `tone`: `default`, `muted`. `as`: `p`, `span`, `div` |
| `Eyebrow` | `cq/typography` | Small uppercase label above a heading. Renders a `<p>`, never a heading |
| `CqButton` | `cq/button` | `variant`: `primary`, `secondary`, `subtle`, `ghost`, `link`. `size`: `sm`, `md` (44px), `lg`, `icon`. Defaults to `type="button"`. `asChild` wraps a Next `<Link>` so it stays a crawlable `<a>`. Icon-only buttons need `aria-label` |
| `Card` (+ `CardHeader`, `CardTitle`, `CardDescription`, `CardBody`, `CardFooter`) | `cq/card` | `variant`: `default`, `muted`, `interactive`. `padding`: `none`, `sm`, `md`, `lg`. `CardTitle as` sets the heading level |
| `cardLinkClassName` / `CardLink` | `cq/card` | Stretched-link pattern: put one descriptive link in the title and the whole interactive card becomes clickable |
| `Badge` | `cq/badge` | `tone`: `neutral`, `blue`, `teal`, `success`, `warning` |
| `Callout` | `cq/callout` | `tone`: `info`, `note`, `success`, `warning`, `error`, plus `title`. Use it for assumptions and finance/health limitations |
| `FormField` | `cq/form` (client) | `label`, `hint`, `error`, `required`, `id`. Wires `id`, `htmlFor`, `aria-describedby`, `aria-invalid` and `required` onto its single child control |
| `TextInput`, `NumberInput`, `Select`, `TextArea` | `cq/form` (client) | 44px controls. `NumberInput` keeps `type="number"` and string values, so calculators keep their own parsing. `prefix`/`suffix` adornments are decorative, so put units in the label |
| `Checkbox` | `cq/form` (client) | Has its own `label` and optional `hint` |
| `RadioGroup` | `cq/form` (client) | A fieldset and legend. `appearance` is `list` (stacked, with hints) or `segmented` (unit/mode switch). Arrow keys work natively |
| `ResultCard` | `cq/result` | A polite live region (`role="status"`) by default. Set `live={false}` for static examples or large tables |
| `ResultValue` | `cq/result` | Headline figure with a label and note. Uses tabular numerals |
| `StatList` | `cq/result` | Semantic `<dl>` of label/value pairs |

### Example

```tsx
import { FormField, NumberInput } from "@workspace/ui/components/cq/form"
import { ResultCard, ResultValue } from "@workspace/ui/components/cq/result"

<FormField label="Loan amount ($)" hint="The amount you borrow." error={amountError} required>
  <NumberInput prefix="$" value={amount} onChange={(e) => setAmount(e.target.value)} />
</FormField>

<ResultCard>
  <ResultValue label="Monthly payment" value={usd.format(payment)} note="60 monthly payments" />
</ResultCard>
```

## Class merging

The default `cn()` (tailwind-merge) cannot tell the font-size utility `text-cq-h2` apart from the colour utility `text-cq-text`. Given both, **it silently drops one**; this was verified during Phase 1. `cqCn` registers the token names, so both are kept and later classes still override earlier ones of the same kind.

When composing `cq-*` utilities, use `cqCn`. The old `cn` is unchanged for the legacy components.

## Migration notes for later phases

- **Phase 2:**
  - Header and footer adopt `Container`, `CqButton` and `font-cq-sans`.
  - At that point apply `font-cq-sans` to `<body>` and set `preload: true` for Inter.
- **Phase 4:**
  - Re-point `apps/web/components/tools/ToolUi.tsx` (`Field`, `NumberInput`, `Segmented`, `ResultPanel`, `BigResult`, `StatList`) to these primitives. Its API stays the same, so the 18 shell-based tools pick them up without logic changes.
  - Then migrate the 39 bespoke calculators one by one. `pnpm test:engines` guards their results.
- **Dark mode:** `dark:` classes exist in legacy markup, but dark mode is forced off (`<html class="light">`). The `cq` tokens are light-only for now. If dark mode is wanted later, add a `.dark` block that redefines the `--cq-*` values; the components need no changes.

## Verification (Phase 1)

| Check | Result |
|---|---|
| `pnpm build` | Pass. 165 pages (164 existing plus the dev-only preview, which renders 404) |
| `pnpm check-types` | Pass, all 7 packages |
| `pnpm lint` | 0 errors. Warnings are the 59 that already existed; none come from new code |
| `pnpm test:engines` (new) | 33 known answers and 47 baseline snapshots pass |
| `pnpm test:finance` | Pass |
| `pnpm test:seo` (against a production server) | Pass, 159 pages |
| HTML payload check | Pass |
| Built HTML, before vs after (161 pages) | 151 identical apart from hashes and one extra `<body>` font-variable class. 7 differ only in the serialized React payload and their rendered markup is identical. 3 differ only in the order of two `<head>` tags (non-deterministic between builds; one flips in the opposite direction) |
| CSS, before vs after | 0 rules removed, 130 added (tokens and new utilities) |
| SEO crawl of all 159 sitemap URLs | Identical titles, descriptions, canonicals, robots, schema and headings |
| Font preloads on existing pages | Unchanged (3). Inter is not downloaded until a page uses it |
| Preview at 375px and desktop | No horizontal scroll. Validation sets `aria-invalid` and announces the error via `aria-describedby` |
