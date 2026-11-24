# CalQuanta: Phase 2 Report (Global Layout)

**Date:** 2026-11-24 · **Branch:** `redes` (on top of the Phase 1 commit `002a7e2`) · **Status:** complete, uncommitted, awaiting approval before Phase 3.

Phase 2 replaces the site header and footer, adds shared layout components, switches the site to one typeface, and fixes the layout issues this exposed.

- No calculator formulas, inputs, outputs, URLs, metadata, canonicals or structured data were changed.
- No page files were rewritten.
- The homepage was not redesigned (that is Phase 3).

---

## 1. Approach

All 91 pages import `Header` and `Footer` from `components/landing/`. Those two files are now one-line aliases to the new `SiteHeader` and `SiteFooter`, so every page picks up the new chrome without editing a single page.

Moving the chrome into a route-group layout was considered and rejected for this phase:

- It would have meant touching all 91 pages.
- It would risk a duplicated header during the transition.

It can still be done later in one sweep.

---

## 2. Components created or modified

### New: `apps/web/components/layout/`

| File | Type | Purpose |
|---|---|---|
| `SiteHeader.tsx` | Server | Skip link, sticky `<header>`, the `#main-content` skip target. Computes category counts on the server and passes 6 small objects to the client part |
| `HeaderClient.tsx` | Client | See [HeaderClient](#headerclient-details) below |
| `SearchDialog.tsx` | Client | See [SearchDialog](#searchdialog-details) below |
| `search-index.ts` | Lazy module | Builds the search index from the tool registry and search-intent keywords, plus a ranking function. Loaded with dynamic `import()` only when search opens |
| `SiteFooter.tsx` | Server | Brand, description, Categories, Calculators, Resources, Legal, dynamic copyright year, advice disclaimer |
| `Logo.tsx` | Server/shared | New CalQuanta mark (inline SVG keypad tile, navy + teal) and wordmark |
| `Breadcrumbs.tsx` | Server | Reusable visible breadcrumb trail (`nav`/`ol`, chevrons, `aria-current="page"`) |
| `PageHeader.tsx` | Server | Standard page heading block: breadcrumbs, eyebrow, single `<h1>`, description, actions. Not applied to existing pages yet (Phase 3+) |
| `States.tsx` | Server/shared | `LoadingState` (animates only when motion is allowed; text label always present) and `EmptyState` |
| `nav-links.ts` | Client-safe data | Primary links, category definitions, the footer's featured calculator links |
| `nav-data.ts` | Server-only data | Category counts from the registry. Never imported by client code |
| `cx.ts` | Utility | Tiny class joiner, so header client code doesn't ship tailwind-merge |

#### HeaderClient details

- Desktop navigation, with Calculators, Blog and About links.
- An accessible **Categories** disclosure.
- Active states.
- A search trigger, with Ctrl+K / ⌘K and `/` shortcuts.
- A Bookmarks link.
- The mobile menu, in a native modal `<dialog>`.

#### SearchDialog details

- Calculator search in a native modal `<dialog>`.
- Live results with an announced count.
- Enter opens the top result; arrow, Home and End keys move through results.
- Empty and loading states.
- A link to the full directory results.

### Reused from Phase 1 (not duplicated)

- `Container`, `Heading`, `Text`, `Eyebrow`, `CqButton` and `Card` from `@workspace/ui/components/cq/*`.
- All `--cq-*` tokens.

### Modified files

| File | Change |
|---|---|
| `apps/web/components/landing/Header.tsx` | Now `export { SiteHeader as Header }` (old markup removed) |
| `apps/web/components/landing/Footer.tsx` | Now `export { SiteFooter as Footer }` (old markup removed) |
| `apps/web/components/tools/ToolBreadcrumbs.tsx` | Visible trail now uses `Breadcrumbs`. **BreadcrumbList JSON-LD, items and the `id="calculator"` anchor are unchanged** |
| `apps/web/components/tools/ToolsBrowser.tsx` | 3 layout-only classes (`min-w-0`, `sm:flex-wrap`, `flex-wrap`) to fix a tablet overflow. No logic change |
| `apps/web/app/layout.tsx` | Site font: Manrope and Geist were removed. Inter is now preloaded and applied to `<body>` (`font-cq-sans`). Geist Mono is kept for code samples. Metadata, analytics and JSON-LD are untouched |
| `apps/web/app/content.css` | See [content.css changes](#contentcss-changes) below |
| `apps/web/app/design-system/DesignSystemPreview.tsx` | Dev-only preview now also shows Breadcrumbs, a PageHeader layout, LoadingState and EmptyState |

#### content.css changes

- Tailwind's `font-sans` now points at Inter.
- `scroll-padding-top` keeps anchor targets clear of the sticky header.
- `select { min-width: 0; max-width: 100% }` stops native selects widening narrow rows.
- A site-wide `prefers-reduced-motion` reset.
- Shared chrome classes (`cq-nav-item`, `cq-footer-link`, `cq-search-trigger`, …) that keep repeated utility strings out of every page's HTML and RSC payload.

**Not changed:** calculator components, engines, `lib/*`, `data/*`, page files, metadata, `sitemap.ts`, `robots.ts`, and the analytics setup.

---

## 3. Header and navigation

| Element | Behaviour |
|---|---|
| Logo | Links home; accessible name "CalQuanta home" |
| Calculators | `/tools`. Active (blue underline bar + navy text, not colour alone) on `/tools` and every `/tools/*` page. `aria-current="page"` only on exact matches |
| Categories (≥1024px) | Disclosure button (`aria-expanded`, `aria-controls`). The panel shows 6 categories with descriptions and **live counts from the registry** (Finance 19, Health & Fitness 7, Date & Time 8, Technology 15, Science 4, Education & Math 4) and "View all 57 calculators". It closes on Escape (focus returns to the button), on a click outside, on focus leaving, and on navigation. The links stay in the HTML when closed, so they are crawlable |
| Blog, About | Active on `/blog*` and `/about` |
| Search | ≥768px: a search box that is a real `<a href="/tools">` (works without JavaScript) and opens the dialog. <768px: an icon button. Shortcuts: Ctrl+K / ⌘K anywhere, and `/` when not typing |
| Bookmarks | ≥1024px: icon (text label from 1280px); active state on `/bookmarks`. In the mobile menu and footer at all sizes. This keeps the destination the old header had |
| Menu (<1024px) | Opens a full-height side sheet (native modal dialog): search, Home, All calculators (57), Blog, About, Bookmarks, then the 6 categories with counts. Focus moves to "Close menu"; Escape or a backdrop click closes it, and focus returns to "Menu" |
| Sticky | Kept (the old header was sticky too). Solid white, no blur effect |
| Print | Header and footer are hidden when printing, matching the existing `print:hidden` handling on calculators |

**Categories point at the existing directory filters** (`/tools?sector=…`). Those pages already render a unique sector guide and canonicalise to `/tools`. The labels match the six sectors that actually exist. The spec's "Math & Science" grouping does not exist as a single filter yet, and inventing it would send users to an incomplete list. Phase 3 can point these at dedicated category pages by editing `nav-links.ts` only.

---

## 4. Footer

| Column | Links |
|---|---|
| Brand | Logo, a factual description, "Free to use. No account required." |
| Categories | The 6 sector links |
| Calculators | The 4 calculators the old footer linked to (Mortgage, Amortization, Auto Loan, Compound Interest), preserving those internal links, plus "All 57 calculators" |
| Resources | Blog and guides, About CalQuanta, How we calculate (`/about#methodology`, anchor verified), Bookmarks |
| Legal | Privacy Policy, Terms of Service |
| Bottom bar | `© {current year} CalQuanta. All rights reserved.` and "Results are estimates for general information and are not financial, tax, legal or medical advice." |

The bottom bar's wording follows the existing Terms of Service, which already contain a "Notice of Non-Professional Advice".

**Deliberately not included** (per "do not invent business information"):

- **Contact, Editorial Policy, Content Review Policy and Disclaimer.** These pages don't exist yet. Contact also needs your verified contact details. They can be added to the Resources column in Phase 5.
- **Social links.** No verified accounts exist.
- **"CalQuanta Systems Inc."** The old footer used this entity name. It is still unconfirmed, so the footer now says "CalQuanta". The name still appears in the root metadata and Organization schema, which are untouched until you confirm it.
- **The copyright year** is rendered when the page is built. Static pages show the year of the latest deployment.

---

## 5. Responsive behaviour

The breakpoints are the Tailwind defaults:

- **<768px:** logo, search icon and Menu.
- **768–1023px:** logo, search box ("Search" plus shortcut) and Menu.
- **≥1024px:** full navigation, search box and Bookmarks icon.
- **≥1280px:** the search box reads "Search calculators" and Bookmarks shows its label.

The footer uses 1 column on phones, 2 from 640px, and 5 from 1024px.

**Overflow sweep:** every page was loaded at **375, 430, 768, 1024 and 1440px** (iframes against the dev server), checking for horizontal overflow, header and footer overflow, and header height.

- **Coverage:** all 57 calculators, `/`, `/tools`, `/tools?sector=finance`, `/blog`, an article, `/about`, `/privacy-policy`, `/terms-of-service`, `/bookmarks`, a state mortgage page and the 404 page, about 350 page/width combinations in total.
- **Header and footer:** no overflow at any width, and the header is 65px everywhere.
- **Page bodies:** see [Overflow fixes made in Phase 2](#overflow-fixes-made-in-phase-2) and [Overflow left for Phase 4](#overflow-left-for-phase-4).

### Overflow fixes made in Phase 2

All of these were checked against the pre-Phase-2 build.

| Page | Before | After | Fix |
|---|---|---|---|
| `/tools` at 768px | 4px | 0 | Toolbar row wraps (`sm:flex-wrap`), section can shrink (`min-w-0`) |
| `/tools?sector=*` at 768px | 3px | 0 | Same |
| `/tools/qr-code-generator` at 375px | 15px | 0 | Global `select { max-width: 100% }` |

### Overflow left for Phase 4

These already existed before Phase 2, sit inside calculator UIs (out of scope for Phase 2), and were not made worse.

| Page at 375px | Before | After | Element |
|---|---|---|---|
| Credit Card Payoff | 30px | 27px | "Fixed Payment / Payoff Goal" toggle row |
| Inflation | 9px | 4px | "Project Future / Historical (US)" toggle row |
| Cron Job Scheduler | 9px | 9px | "Visual Builder / Raw Expression" tabs |
| Color Converter | 63px | 64px | Colour text input (fixed 270px) |
| Barcode Generator | 12px | 12px | "Custom Fields" tab button |
| Color Converter at 430px | 8px | 9px | Same input |

---

## 6. Accessibility improvements

- **Mobile navigation now exists.** Before Phase 2, phones had only "Get Started".
- **Skip link** ("Skip to main content") is the first focusable element. It is visible on focus and targets an anchor right after the header. Verified with the keyboard.
- **Semantic landmarks:**
  - `header`.
  - `nav aria-label="Main"`.
  - `nav aria-label="Breadcrumb"`.
  - Footer `nav`s labelled per column, with `h2` column headings.
  - The dialogs' titles are not headings, so nothing precedes the page's `<h1>`.
- **Keyboard:**
  - Everything is reachable with Tab.
  - Categories opens with Enter/Space and closes with Escape, returning focus.
  - Search: arrow keys, Home/End, Enter.
  - The dialogs trap focus natively and return it on close (verified for the menu and search in dev and production).
- **Visible focus:** a 2px blue outline (6.77:1) on every interactive element in the chrome.
- **Labels:**
  - The search input has a `<label>`.
  - Icon-only buttons have `aria-label`s ("Search calculators", "Close menu").
  - Category counts read "19 calculators".
- **State is announced:** `aria-expanded` on Categories and Menu, `aria-current` on active pages and breadcrumbs, and a live result count in search.
- **Contrast:** all chrome text uses Phase 1 tokens. Body text is 16.27:1, muted text 5.48:1, links and active indicators 6.77:1. The old brand blue (3.98:1) is no longer used in the chrome.
- **Not colour alone:** the active link has an underline bar and weight change.
- **Reduced motion:** a site-wide reset (animations and transitions effectively off), and the loading spinner only animates with `motion-safe`. This also stops the 404 page's bouncing icon for users who ask for reduced motion.
- **Touch targets:** the Menu, search icon and Close buttons are 44px; mobile menu rows are 48px.

---

## 7. SEO considerations

### Preserved and verified

- **Identical SEO metrics:** a crawl of all **159 sitemap URLs** against production builds before and after Phase 2 found every one identical:
  - titles, descriptions, canonicals and robots;
  - Open Graph and Twitter tags;
  - JSON-LD types and counts;
  - one `<h1>` per page;
  - heading order (nothing new before any `<h1>`);
  - every URL returns 200.
- **`pnpm test:seo` passes:** 159 pages, WebPage schema and breadcrumbs on 108 calculator and state pages, directory links, titles, headings, dates and canonical preservation.
- **No URLs changed and no redirects were added.** Every header and footer destination (19 unique links) returns HTTP 200, including `/about#methodology` and `#main-content`.
- **Crawlable navigation:** all header and footer links are real `<a href>` elements in the server HTML. The Categories panel stays in the HTML when closed. Only the mobile menu and search dialog contents render on demand, and their destinations are already crawlable elsewhere.
- **More internal links on every page:** 6 categories, the directory, Blog, About, Methodology and the 4 featured calculators, in both header and footer.

### Page weight

The new chrome costs about **+2.6–3.5 KB gzipped HTML per page**:

| Page | Before | After |
|---|---|---|
| `/` | 12.2 KB | 15.7 KB |
| A calculator | 11.2 KB | 13.8 KB |

These figures are after deliberate trimming. The first version added +42 KB raw per page. Moving the dialog contents to on-demand rendering and shared CSS classes cut that to about +15 KB raw.

### JavaScript and fonts

- **Initial JS:** about +45 KB uncompressed per page. The header's client code itself is about 18 KB raw / 5 KB gzipped.
- **Search index:** about 70 KB, loaded only when search first opens. Verified that it is not requested on page load.
- **Fonts:** reduced from 3 families to 2 (Inter + Geist Mono), with 2 preloaded files instead of 3.

---

## 8. Tests performed

| Test | Result |
|---|---|
| `pnpm --filter web build` | ✅ Pass, 165 pages (164 existing + dev-only `/design-system`) |
| `pnpm check-types` | ✅ 7/7 packages pass |
| `pnpm lint` | ✅ 0 errors. 59 warnings, all pre-existing (Phase 1 baseline: 59). New and changed files lint clean |
| `pnpm test:engines` | ✅ 33 known answers + 47 baseline snapshots, so no calculation output changed |
| `pnpm test:finance` | ✅ Pass |
| `pnpm test:seo` (production server) | ✅ Pass, 159 pages |
| `scripts/verify-html-payload.mjs` | ✅ Pass. Sprite references went from 2,556 to 2,278 because the old header and footer used a sprite icon and the new logo is inline SVG |
| SEO crawl diff vs Phase 1 (159 URLs) | ✅ 0 metric differences |
| Header/footer link check | ✅ 19/19 unique destinations return 200; both anchors exist |
| Responsive overflow sweep (5 widths, all calculators and key pages) | ✅ Header and footer clean everywhere; 3 pre-existing page overflows fixed; 6 pre-existing calculator overflows recorded for Phase 4 |
| Desktop keyboard | ✅ Skip link → logo → nav → Categories (Enter opens, Escape closes, focus returns); Ctrl+K search, arrow keys, Enter navigates, dialog closes, scroll unlocks |
| Mobile, 375 and 430px (dev and production) | ✅ Menu opens with focus on Close; links and active state work; Escape returns focus to Menu; search from the menu → Enter → navigates; no horizontal scroll |
| Visual check | ✅ Screenshots at 375, 768, 1024 and 1440px: header fits on one line at every width (fixed a wrapping search label at 768/1024) |
| Calculators still work | ✅ BMI calculates (23, Normal weight); salary page computes ($61,593 net on default inputs); bookmark toggle saves, shows on `/bookmarks` through the new header link, and removes |
| Console | ✅ No errors on fresh loads. The only warnings are the pre-existing Recharts `width(-1)` notices |

---

## 9. Remaining issues and notes

1. **Six pre-existing calculator overflows** on small phones (see [Overflow left for Phase 4](#overflow-left-for-phase-4)). They belong in the Phase 4 calculator template work.
2. **Contact, Editorial Policy, Content Review Policy and Disclaimer pages don't exist.** The footer is ready to list them once they're created in Phase 5. Contact needs your verified details.
3. **"CalQuanta Systems Inc."** is still in the root metadata (`authors`, `creator`, `publisher`) and Organization JSON-LD. It was left unchanged pending your confirmation; only the footer text changed.
4. **Category links use `?sector=` filters** until Phase 3 creates category pages. Changing them is a one-file edit (`nav-links.ts`).
5. **The typeface change is site-wide.** Pages now render in Inter instead of Geist/Manrope. No layout breakage was found in the sweep, but text is very slightly wider, which is why a few pre-existing overflows moved by 1px.
6. **Initial JavaScript is about 45 KB (uncompressed) higher per page** because the header is now interactive. The search index is lazy. Further savings are possible in Phase 7, for example by trimming the shared bundle the old pages already carry.
7. **The `/design-system` preview** remains development-only (404 in production, noindex, not in the sitemap).

**Phase 2 is complete. Waiting for approval before starting Phase 3 (homepage and discovery).**
