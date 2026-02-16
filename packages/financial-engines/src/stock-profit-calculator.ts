export interface StockProfitInput {
    buyPrice: number;
    sellPrice: number;
    shares: number;
    buyCommission: number;
    sellCommission: number;
}

export interface StockProfitResult {
    totalBuyCost: number;
    grossBuyValue: number; // buyPrice * shares
    totalSellValue: number; // (sellPrice * shares) - sellCommission
    grossSellValue: number; // sellPrice * shares
    netProfit: number;
    roi: number; // Return on Investment percentage
    breakEvenPrice: number;
    isProfit: boolean;
}

export function calculateStockProfit(
    input: StockProfitInput,
): StockProfitResult {
    const { buyPrice, sellPrice, shares, buyCommission, sellCommission } =
        input;

    const grossBuyValue = buyPrice * shares;
    const totalBuyCost = grossBuyValue + buyCommission;

    const grossSellValue = sellPrice * shares;
    const totalSellValue = grossSellValue - sellCommission;

    const netProfit = totalSellValue - totalBuyCost;

    // Avoid division by zero
    const roi = totalBuyCost > 0 ? (netProfit / totalBuyCost) * 100 : 0;

    // Break Even Price = (Total Cost to recover + Fees for selling) / shares ?
    // No, break even means price needed such that: (Price * Shares) - SellCommission - BuyCommission - (BuyPrice * Shares) = 0
    // Price * Shares = BuyPrice * Shares + BuyCommission + SellCommission
    // Price = BuyPrice + (BuyCommission + SellCommission) / Shares
    const breakEvenPrice =
        shares > 0 ? buyPrice + (buyCommission + sellCommission) / shares : 0;

    return {
        totalBuyCost,
        grossBuyValue,
        totalSellValue,
        grossSellValue,
        netProfit,
        roi,
        breakEvenPrice,
        isProfit: netProfit >= 0,
    };
}
