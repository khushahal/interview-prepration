/*You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money.

Return the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return -1.

You may assume that you have an infinite number of each kind of coin.

 

Example 1:

Input: coins = [1,2,5], amount = 11
Output: 3
Explanation: 11 = 5 + 5 + 1
Example 2:

Input: coins = [2], amount = 3
Output: -1
Example 3:

Input: coins = [1], amount = 0
Output: 0


Dp problem.


Time and Space Complexity:

Time Complexity: O(S⋅n), where S is the amount and n is the number of coin denominations. This is because we have two nested loops: the outer loop runs S times, and the inner loop runs n times.
Space Complexity: O(S), for the dp array of size amount + 1

*/


function coinChange (coins, amount) {

    //base case
    if(amount < 1){
        return 0;
    }

     // Create a DP array to store the minimum number of coins for each amount from 0 to 'amount'.
    // Initialize all values to a value greater than 'amount' (e.g., amount + 1 or Infinity),
    // which will signify that the amount is currently unreachable.
    const dp = new Array(amount+1).fill(amount+1);
    dp[0] = 0;
    
    console.log(" dp ", dp);

    for(let i=1; i<=amount; i++){
        for(let coin of coins){
            if(i-coin >= 0){
                dp[i] = Math.min(dp[i], 1+ dp[i-coin]);
            }
        }
    }

    console.log(" dp ", dp);

    return dp[amount] > amount ? -1 : dp[amount];
};



// console.log(" Coin ", coinChange([186,419,83,408], 6249))
console.log(" Coin ", coinChange([1,2,5], 11))