/*

You are given an array prices where prices[i] is the price of a given stock on the ith day.

You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock.

Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.

 

Example 1:

Input: prices = [7,1,5,3,6,4]
Output: 5
Explanation: Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.
Note that buying on day 2 and selling on day 1 is not allowed because you must buy before you sell.
Example 2:

Input: prices = [7,6,4,3,1]
Output: 0
Explanation: In this case, no transactions are done and the max profit = 0.
 


using Kadane algo, O(n), greedy algo 

*/


/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function(prices) {
    if (!prices || prices.length < 2) {
        return 0; // Not enough days to make a transaction
    }

    let minPriceSoFar = Infinity; // Initialize with a very large number
    let maxProfit = 0;            // Initialize maximum profit to 0

    for (let i = 0; i < prices.length; i++) {
        const currentPrice = prices[i];

        // Option 1: Calculate profit if we sell today
        // This must use the minPriceSoFar *before* considering currentPrice for buying.
        maxProfit = Math.max(maxProfit, currentPrice - minPriceSoFar);

        // Option 2: Update the minimum price for future buying opportunities
        minPriceSoFar = Math.min(minPriceSoFar, currentPrice);
    }

    return maxProfit;
};

// --- Test Cases ---
console.log("Test 1:", maxProfit([7, 2, 5, 3, 6, 4, 1, 8])); // Output: 5
/*console.log("Test 2:", maxProfit([7, 6, 4, 3, 1]));    // Output: 0
console.log("Test 3:", maxProfit([1]));               // Output: 0
console.log("Test 4:", maxProfit([2, 4, 1]));          // Output: 2 (Buy at 2, sell at 4)
console.log("Test 5:", maxProfit([1, 2]));             // Output: 1 (Buy at 1, sell at 2)*/