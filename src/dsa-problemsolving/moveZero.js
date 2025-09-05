/*Given an integer array nums, move all 0's to the end of it while maintaining the relative order of the non-zero elements.

Note that you must do this in-place without making a copy of the array.

 

Example 1:

Input: nums = [0,1,0,3,12]
Output: [1,3,12,0,0]
Example 2:

Input: nums = [0]
Output: [0]
 

Constraints:

1 <= nums.length <= 104
-231 <= nums[i] <= 231 - 1
 

Follow up: Could you minimize the total number of operations done?

solution: 2 pointter 

1; for itirating
2:- to keep rembember the place where we can replace the zero.
*/

var moveZeroes = function (nums) {
  //base case
  if (nums.length <= 1) {
    return nums;
  }

  let zeroReplaceIndex = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      if (nums[zeroReplaceIndex] === 0) {
        let temp = nums[i];
        nums[i] = nums[zeroReplaceIndex];
        nums[zeroReplaceIndex] = temp;
      }

      zeroReplaceIndex++;
    }
  }

  return nums;
};

console.log(" [0,1,0,3,12] ", moveZeroes([0, 1, 0, 3, 12]));
