// Print all subarrays with a given sum k in an array

// Input:
// [3,4,-7,1,3,3,1,-4]
// k = 7

// Output:
// [3, 4]
// [3, 4, -7, 1, 3, 3]
// [1, 3, 3]
// [3, 3, 1]

//Its solution with optimial will be using map of prefix sum.
/**
 * 

 * Prints all subarrays of a given array that sum up to a target value k.
 *
 * This function uses a hash map (Map in JavaScript) to store the cumulative sum
 * encountered so far and the count of times that sum has appeared.
 *
 * The logic is based on the idea that if `current_sum - k` exists in the hash map,
 * it means there's a subarray ending at the current index whose sum is `k`.
 *
 * Time Complexity: O(N) where N is the number of elements in the array.
 * Each element is processed once. Map operations (set, get) are O(1) on average.
 * Space Complexity: O(N) in the worst case, for storing sums in the hash map.
 * In the worst case, all prefix sums could be distinct.
 *
 * @param {number[]} nums - The input array of numbers.
 * @param {number} k - The target sum.
 * @returns {Array<Array<number>>} An array of arrays, where each inner array is a subarray
 * that sums to k. Note: This implementation only collects
 * the subarrays, it does not print them directly within the core logic,
 * but the example usage will print them.
 */



 */


function maxSubArray(arr){


    for(let i=0; i<arr.length; i++){
        
    }

}


console.log("[3,4,-7,1,3,3,1,-4] ", maxSubArray([3,4,-7,1,3,3,1,-4]));