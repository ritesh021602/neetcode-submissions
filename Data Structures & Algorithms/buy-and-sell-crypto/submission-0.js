class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let profit =0;
        let sellPrice = prices[0]
        prices.forEach((item)=>{
           sellPrice = Math.min(sellPrice,item)
           let sellToday = item-sellPrice
           profit = Math.max(profit,sellToday)
        })
        return profit
    }
}
