// Retail pricing math: sales tax, profit margin / markup, and discounts.

// State sales tax rates as of July 1, 2026, from the Tax Foundation's "State and Local Sales Tax
// Rates, Midyear 2026" (https://taxfoundation.org/data/all/state/2026-sales-tax-rates-midyear/).
// State rates include the mandatory statewide local add-ons in CA (1.25%), UT (1.25%) and VA (1%).
// Rates the table rounds are given exactly: MO 4.225, NM 4.875, MN 6.875, NJ 6.625.
// avgLocal is the population-weighted average local rate (as of January 1, 2026).
export interface StateSalesTax {
    name: string;
    state: number;
    avgLocal: number;
}

export const STATE_SALES_TAX: StateSalesTax[] = [
    { name: "Alabama", state: 4, avgLocal: 5.46 },
    { name: "Alaska", state: 0, avgLocal: 1.82 },
    { name: "Arizona", state: 5.6, avgLocal: 2.94 },
    { name: "Arkansas", state: 6.5, avgLocal: 2.98 },
    { name: "California", state: 7.25, avgLocal: 1.78 },
    { name: "Colorado", state: 2.9, avgLocal: 4.99 },
    { name: "Connecticut", state: 6.35, avgLocal: 0 },
    { name: "Delaware", state: 0, avgLocal: 0 },
    { name: "District of Columbia", state: 6, avgLocal: 0 },
    { name: "Florida", state: 6, avgLocal: 0.98 },
    { name: "Georgia", state: 4, avgLocal: 3.56 },
    { name: "Hawaii", state: 4, avgLocal: 0.5 },
    { name: "Idaho", state: 6, avgLocal: 0.03 },
    { name: "Illinois", state: 6.25, avgLocal: 2.73 },
    { name: "Indiana", state: 7, avgLocal: 0 },
    { name: "Iowa", state: 6, avgLocal: 0.94 },
    { name: "Kansas", state: 6.5, avgLocal: 2.21 },
    { name: "Kentucky", state: 6, avgLocal: 0 },
    { name: "Louisiana", state: 5, avgLocal: 5.13 },
    { name: "Maine", state: 5.5, avgLocal: 0 },
    { name: "Maryland", state: 6, avgLocal: 0 },
    { name: "Massachusetts", state: 6.25, avgLocal: 0 },
    { name: "Michigan", state: 6, avgLocal: 0 },
    { name: "Minnesota", state: 6.875, avgLocal: 1.26 },
    { name: "Mississippi", state: 7, avgLocal: 0.06 },
    { name: "Missouri", state: 4.225, avgLocal: 4.22 },
    { name: "Montana", state: 0, avgLocal: 0 },
    { name: "Nebraska", state: 5.5, avgLocal: 1.48 },
    { name: "Nevada", state: 6.85, avgLocal: 1.39 },
    { name: "New Hampshire", state: 0, avgLocal: 0 },
    { name: "New Jersey", state: 6.625, avgLocal: 0 },
    { name: "New Mexico", state: 4.875, avgLocal: 2.8 },
    { name: "New York", state: 4, avgLocal: 4.54 },
    { name: "North Carolina", state: 4.75, avgLocal: 2.35 },
    { name: "North Dakota", state: 5, avgLocal: 2.09 },
    { name: "Ohio", state: 5.75, avgLocal: 1.54 },
    { name: "Oklahoma", state: 4.5, avgLocal: 4.56 },
    { name: "Oregon", state: 0, avgLocal: 0 },
    { name: "Pennsylvania", state: 6, avgLocal: 0.34 },
    { name: "Rhode Island", state: 7, avgLocal: 0 },
    { name: "South Carolina", state: 6, avgLocal: 1.49 },
    { name: "South Dakota", state: 4.2, avgLocal: 1.91 },
    { name: "Tennessee", state: 7, avgLocal: 2.61 },
    { name: "Texas", state: 6.25, avgLocal: 1.95 },
    { name: "Utah", state: 6.1, avgLocal: 1.32 },
    { name: "Vermont", state: 6, avgLocal: 0.43 },
    { name: "Virginia", state: 5.3, avgLocal: 0.47 },
    { name: "Washington", state: 6.5, avgLocal: 3.07 },
    { name: "West Virginia", state: 6, avgLocal: 0.6 },
    { name: "Wisconsin", state: 5, avgLocal: 0.72 },
    { name: "Wyoming", state: 4, avgLocal: 1.39 },
];

const round2 = (n: number) => Math.round(n * 100) / 100;

export interface SalesTaxResult {
    beforeTax: number;
    tax: number;
    afterTax: number;
}

/** Add tax to a pre-tax price, or ("remove") back it out of a tax-inclusive total. */
export function salesTax(amount: number, ratePct: number, mode: "add" | "remove"): SalesTaxResult {
    const r = ratePct / 100;
    if (mode === "add") {
        const tax = round2(amount * r);
        return { beforeTax: round2(amount), tax, afterTax: round2(amount + tax) };
    }
    const beforeTax = round2(amount / (1 + r));
    return { beforeTax, tax: round2(amount - beforeTax), afterTax: round2(amount) };
}

export interface MarginResult {
    cost: number;
    price: number;
    profit: number;
    /** Profit ÷ price × 100 (gross margin). */
    marginPct: number;
    /** Profit ÷ cost × 100. */
    markupPct: number;
}

/** Solve for the missing values from cost plus one of price, margin % or markup %. */
export function margin(
    cost: number,
    known: { price: number } | { marginPct: number } | { markupPct: number },
): MarginResult | null {
    let price: number;
    if ("price" in known) price = known.price;
    else if ("marginPct" in known) {
        if (known.marginPct >= 100) return null;
        price = cost / (1 - known.marginPct / 100);
    } else price = cost * (1 + known.markupPct / 100);
    if (!(price > 0) || cost < 0) return null;
    const profit = price - cost;
    return {
        cost,
        price: round2(price),
        profit: round2(profit),
        marginPct: round2((profit / price) * 100),
        markupPct: cost > 0 ? round2((profit / cost) * 100) : Infinity,
    };
}

export interface DiscountResult {
    original: number;
    finalPrice: number;
    saved: number;
    /** Overall percent off the original price. */
    totalPercentOff: number;
    afterTax: number | null;
}

/**
 * Apply a percent-off discount, an optional second percent-off on the reduced price ("stacked"),
 * and an optional flat amount off, in that order. Tax, if given, applies to the final price.
 */
export function discount(
    original: number,
    percentOff: number,
    extraPercentOff = 0,
    amountOff = 0,
    taxPct?: number,
): DiscountResult {
    const afterFirst = original * (1 - percentOff / 100);
    const afterSecond = afterFirst * (1 - extraPercentOff / 100);
    const finalPrice = Math.max(0, afterSecond - amountOff);
    const saved = original - finalPrice;
    return {
        original: round2(original),
        finalPrice: round2(finalPrice),
        saved: round2(saved),
        totalPercentOff: original > 0 ? round2((saved / original) * 100) : 0,
        afterTax: taxPct ? round2(finalPrice * (1 + taxPct / 100)) : null,
    };
}
