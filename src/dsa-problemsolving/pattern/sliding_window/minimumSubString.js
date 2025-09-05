/*


76. Minimum Window Substring
Hard

Topics
premium lock icon
Companies

Hint
Given two strings s and t of lengths m and n respectively, return the minimum window substring of s such that every character in t (including duplicates) is included in the window. If there is no such substring, return the empty string "".

The testcases will be generated such that the answer is unique.

 

Example 1:

Input: s = "ADOBECODEBANC", t = "ABC"
Output: "BANC"
Explanation: The minimum window substring "BANC" includes 'A', 'B', and 'C' from string t.
Example 2:

Input: s = "a", t = "a"
Output: "a"
Explanation: The entire string s is the minimum window.
Example 3:

Input: s = "a", t = "aa"
Output: ""
Explanation: Both 'a's from t must be included in the window.
Since the largest window of s only has one 'a', return empty string.


Solution :-  Minimum sliding window first expand the window and then shrink the window.

time :- Time Complexity: O(N + M)

Space Complexity: O(M)

*/

var minWindow = function (s, t) {
  //base case
  if (t.length > s.length) {
    return "";
  }

  if (s.length === 0 || t.length === 0) {
    return "";
  }

  if (s.length === t.length && s === t) {
    return s;
  }

  let left = 0,
    right = 0,
    count = 0,
    start = 0,
    totalLenght = t.length;
  let min = Infinity;

  let containerMap = new Map();

  for (let key of t) {
    containerMap.set(key, (containerMap.get(key) || 0) + 1);
  }

  totalLenght = containerMap.size;

  let currentFrequency = new Map();

  while (right <= s.length) {
    let c = s[right];
    currentFrequency.set(c, (currentFrequency.get(c) || 0) + 1);

    //if currentFrequency is equal to containerMap then we should increase the count. to handle the duplicate
    if (currentFrequency.get(c) === containerMap.get(c)) {
      count++;
    }

    if (count === totalLenght) {
      //shrink the window here.
      while (
        currentFrequency.get(s[left]) > containerMap.get(s[left]) ||
        containerMap.get(s[left]) === undefined
      ) {
        if (containerMap.has(s[left])) {
          currentFrequency.set(s[left], currentFrequency.get(s[left]) - 1);

          //by shrinking if the currentFrequency count is lesser than the containerMap count then we should decrease the count as well.
          if (currentFrequency.get(s[left]) < containerMap.get(s[left])) {
            count--;
          }
        }

       
   
        left++;

           console.log(" inside the while ", left, right);
      }

        

       min = Math.min(min, right - left + 1);

       if(min === right - left + 1){
        start = left;
       }
    }

    console.log(
      "char:",
      c,
      " right: ",
      right,
      " left: ",
      left,
      " min: ",
      min,
      " count: ",
      count,
      "totalLenght: ",
      totalLenght
    );

    right++;
  }

  return min === Infinity ? "" : s.slice(start, start + min);
};

// console.log(" ", minWindow("ADOBECODEBANC", "ABC"));
// console.log(" ", minWindow("a", "a"));
// console.log(" ", minWindow("aa", "a"));
// console.log(" ", minWindow("a", "b"));
// console.log(" ", minWindow("aa", "aa"));
// console.log(" ", minWindow("bbaa", "aba")); // baa -- 3
// console.log(" ", minWindow("ab", "a")); // a -- 1
console.log(" ", minWindow("cabwefgewcwaefgcf", "cae")); // a -- 1
