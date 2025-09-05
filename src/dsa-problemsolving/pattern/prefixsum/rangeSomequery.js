/**
 * https://blog.algomaster.io/p/15-leetcode-patterns
 * 
 * 
 * Types of LeetCode Questions Using This Pattern
The prefix sum pattern is the optimal solution for any problem where you need to repeatedly calculate the sum of a contiguous subarray. If you see the words "range sum," "subarray sum," or "pivot," your mind should immediately consider prefix sums.

Here are some classic examples:

1. Direct Range Sum Queries

LeetCode 303. Range Sum Query - Immutable: This is the exact problem you implemented.

LeetCode 304. Range Sum Query 2D - Immutable: A 2D version where you create a 2D prefix sum matrix to find the sum of a rectangular subgrid in O(1) time.

2. Subarray Sum Problems

LeetCode 560. Subarray Sum Equals K: Find the number of subarrays that sum to a target k. This is a very common and important problem. You use a prefix sum combined with a hash map. As you iterate, you calculate the current prefix sum (currentSum) and check if currentSum - k exists in your map. If it does, you've found a valid subarray.

LeetCode 523. Continuous Subarray Sum: Check if there's a subarray of size at least 2 that sums to a multiple of k. This uses a similar prefix sum and hash map approach but with modular arithmetic.

3. Finding a Pivot or Equilibrium Point

LeetCode 724. Find Pivot Index: Find an index where the sum of elements to the left equals the sum of elements to the right. By first calculating the total sum of the array, you can iterate through the array once. At each index i, the leftSum is the prefix sum up to that point, and the rightSum can be calculated as totalSum - leftSum - nums[i]. This allows for an O(n) solution.

In short, this pattern is a fundamental building block. It trades O(n) extra space for the ability to make range-based calculations incredibly fast.

 * Prefix Sum involves preprocessing an array to create a new array where each element at index i represents the sum of the array from the start up to i. This allows for efficient sum queries on subarrays.
    Use this pattern when you need to perform multiple sum queries on a subarray or need to calculate cumulative sums.


 * Given an integer array nums, handle multiple queries of the following type:

Calculate the sum of the elements of nums between indices left and right inclusive where left <= right.
Implement the NumArray class:

NumArray(int[] nums) Initializes the object with the integer array nums.
int sumRange(int left, int right) Returns the sum of the elements of nums between indices left and right inclusive (i.e. nums[left] + nums[left + 1] + ... + nums[right]).
 

Example 1:

Input
["NumArray", "sumRange", "sumRange", "sumRange"]
[[[-2, 0, 3, -5, 2, -1]], [0, 2], [2, 5], [0, 5]]
Output
[null, 1, -1, -3]

Explanation
NumArray numArray = new NumArray([-2, 0, 3, -5, 2, -1]);
numArray.sumRange(0, 2); // return (-2) + 0 + 3 = 1
numArray.sumRange(2, 5); // return 3 + (-5) + 2 + (-1) = -1
numArray.sumRange(0, 5); // return (-2) + 0 + 3 + (-5) + 2 + (-1) = -3


 * 
 * 
 */

/**
 * @param {number[]} nums
 */
var NumArray = function (nums) {
  let prefixSum = [0];
  for (let i = 0; i < nums.length; i++) {
    prefixSum.push(prefixSum[i] + nums[i]);
  }
  this.nums = nums;
  this.prefixSum = prefixSum;
};

/**
 * @param {number} left
 * @param {number} right
 * @return {number}
 */
NumArray.prototype.sumRange = function (left, right) {
  return this.prefixSum[right + 1] - this.prefixSum[left];
};

/**
 * Your NumArray object will be instantiated and called as such:
 * var obj = new NumArray(nums)
 * var param_1 = obj.sumRange(left,right)
 */

const numArray = new NumArray([-2, 0, 3, -5, 2, -1]);
console.log(numArray.sumRange(0, 2)); // return (-2) + 0 + 3 = 1
console.log(numArray.sumRange(2, 5)); // return 3 + (-5) + 2 + (-1) = -1
console.log(numArray.sumRange(0, 5)); // return (-2) + 0 + 3 + (-5) + 2 + (-1) = -3
