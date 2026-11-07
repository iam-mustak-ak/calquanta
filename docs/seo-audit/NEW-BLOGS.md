# Four focused calculator articles

Created 8 November 2026. These extend the existing general guides with specific tasks and worked examples. They add four URLs; no existing article or calculator URL is renamed, removed, or redirected.

| Article | New path | Search intent | Calculator destination |
| --- | --- | --- | --- |
| Mortgage Payment vs. Principal and Interest: A Worked Example | `/blog/mortgage-payment-vs-principal-interest-example` | Why the total mortgage payment exceeds principal and interest | Mortgage calculator; amortization schedule |
| An Extra $100 on a Student Loan: Payment and Interest Example | `/blog/extra-100-student-loan-payment-example` | Interest and payoff time saved by a specific extra monthly payment | Student loan calculator; student loan payoff calculator |
| Cron Every 15 Minutes: Expressions, Time Zones and Examples | `/blog/cron-every-15-minutes-examples-time-zones` | A usable five-field expression, schedule examples, and deployment checks | Cron expression generator |
| Mbps vs. MB/s: Calculate Download Time for a 1 GB File | `/blog/mbps-vs-mb-per-second-download-time` | Convert connection speed to a file transfer estimate and resolve decimal/binary differences | Bandwidth/download-time calculator |

Each article has original explanatory text, a worked-example table, sources beside the relevant claims, a direct tool call to action, publication metadata, BlogPosting/BreadcrumbList structured data, a self-referencing canonical, and links from its related calculator page. The blog index lists them first; the sitemap includes them automatically through the post registry.

## Source and numerical checks

- Mortgage distinctions: [CFPB principal-and-interest versus total payment](https://www.consumerfinance.gov/ask-cfpb/on-a-mortgage-whats-the-difference-between-my-principal-and-interest-payment-and-my-total-monthly-payment-en-1941/), [escrow explanation](https://www.consumerfinance.gov/ask-cfpb/what-is-an-escrow-or-impound-account-en-140/), and [Loan Estimate guide](https://www.consumerfinance.gov/owning-a-home/loan-estimate/).
- Student loan servicing: [CFPB payment allocation](https://www.consumerfinance.gov/ask-cfpb/how-is-my-student-loan-payment-applied-to-my-account-en-605/) and [Federal Student Aid repayment calculator](https://studentaid.gov/articles/repayment-calculator/).
- Cron: [Linux crontab manual](https://man7.org/linux/man-pages/man5/crontab.5.html), with examples checked against the current five-field builder and its local-clock implementation.
- Transfer units: [NIST binary-prefix reference](https://physics.nist.gov/cuu/Units/binary.html), with arithmetic checked against the actual bandwidth engine.

Financial and transfer examples were independently computed before drafting, then verified with the actual engines by `pnpm test:finance`. In the student-loan model, the standard interest is $9,069.46 versus $6,316.14 with $100 extra each month; the model saves 34 months. The mortgage example totals $2,486.20 including its illustrative extra costs. A decimal 1 GB file takes 80 ideal seconds at 100 Mbps, while 1 GiB takes approximately 85.9 seconds. The articles distinguish assumptions and limitations from actual lender, servicer, or network outcomes.

## Validation and rollout

Final result: fresh production build, web typecheck, targeted lint, numerical examples, and production SEO checks all passed. The sitemap contains 138 pages, including all 134 original URLs and the four additions.

`scripts/verify-seo.mjs` retains the original 134-URL/canonical baseline and adds the four new registry entries. It checks each new article's schema, dates, example table, blog-index link, calculator-page link, and sitemap inclusion. Evidence is stored in `blog-build.log`, `blog-typecheck.log`, `blog-lint.log`, and `blog-seo-regression.log`.

These are intent-based editorial topics, not measured search-volume or conversion claims. Deployment is needed before the public site changes. After deployment, inspect the four new www URLs in Search Console, check the rendered content, and request indexing if appropriate. Monitor indexing, impressions, queries, and actual tool usage. New articles do not guarantee rankings, and the site's existing indexing work remains important.
