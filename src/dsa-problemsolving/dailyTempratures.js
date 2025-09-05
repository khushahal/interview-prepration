/*

Given an array of integers temperatures represents the daily temperatures, return an array answer such that answer[i] is the number of days you have to wait after the ith day to get a warmer temperature. If there is no future day for which this is possible, keep answer[i] == 0 instead.

 

Example 1:

Input: temperatures = [73,74,75,71,69,72,76,73]
Output: [1,1,4,2,1,1,0,0]
Example 2:

Input: temperatures = [30,40,50,60]
Output: [1,1,1,0]
Example 3:

Input: temperatures = [30,60,90]
Output: [1,1,0]
 
Solve pattern:- Monotonic stack from largest to smallest.


*/


/**
 * @param {number[]} temperatures
 * @return {number[]}
 */
var dailyTemperatures = function(temperatures) {
    const n = temperatures.length;
    // Initialize the answer array with zeros.
    const answer = new Array(n).fill(0);
    // Initialize an empty stack. This stack will store indices.
    const stack = []; // Monotonically decreasing stack of indices (by temperature value)

    // Iterate through the temperatures array from right to left.
    for (let i = n - 1; i >= 0; i--) {
        const currentTemp = temperatures[i];

        // While the stack is not empty AND the temperature at the index on top of the stack
        // is less than or equal to the current temperature, pop from the stack.
        // This is because currentTemp is warmer or equal, making the popped day irrelevant
        // as a "next warmer" day for currentTemp or any day to its left.
        while (stack.length > 0 && temperatures[stack[stack.length - 1]] <= currentTemp) {
            stack.pop();
        }

        // If the stack is not empty after popping, the top element is the next warmer day.
        if (stack.length > 0) {
            // The difference between the current index and the index on top of the stack
            // gives the number of days to wait.
            answer[i] = stack[stack.length - 1] - i;
        } 
        // If the stack is empty, there is no warmer temperature to the right, so answer[i] remains 0.

        // Push the current index onto the stack.
        // This maintains the decreasing monotonic property of the stack (from bottom to top).
        stack.push(i);
    }

    return answer;
};

// --- Test Cases ---
console.log("Test Case 1:");
console.log(dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73])); // Expected: [1, 1, 4, 2, 1, 1, 0, 0]

console.log("\nTest Case 2:");
console.log(dailyTemperatures([30, 40, 50, 60])); // Expected: [1, 1, 1, 0]

console.log("\nTest Case 3:");
console.log(dailyTemperatures([30, 60, 90])); // Expected: [1, 1, 0]

console.log("\nTest Case 4 (Decreasing Temps):");
console.log(dailyTemperatures([80, 70, 60, 50])); // Expected: [0, 0, 0, 0]

console.log("\nTest Case 5 (Mixed Temps):");
console.log(dailyTemperatures([55, 38, 53, 81, 61, 77, 65, 43])); // Expected: [3, 1, 1, 0, 1, 0, 0, 0]