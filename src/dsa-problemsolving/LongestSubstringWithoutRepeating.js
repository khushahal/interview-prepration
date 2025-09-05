// Given a string s, find the length of the longest substring without duplicate characters.

 

// Example 1:

// Input: s = "abcabcbb"
// Output: 3
// Explanation: The answer is "abc", with the length of 3.
// Example 2:

// Input: s = "bbbbb"
// Output: 1
// Explanation: The answer is "b", with the length of 1.
// Example 3:

// Input: s = "pwwkew"
// Output: 3
// Explanation: The answer is "wke", with the length of 3.
// Notice that the answer must be a substring, "pwke" is a subsequence and not a substring.



function longestSubstring(str){
    let obj = {};
    let left = 0;
    let right = 0;
    let max = 1;

 
    while(right < str.length) {
        let char = str[right];

        if(obj[char] && obj[char] > left ){
            left = obj[char];
        } 

        max = Math.max(max, (right+1-left));
        obj[char] = right+1;


        console.log(" char ", char);
        console.log(" max ", max);
        console.log(" left ", left);
        console.log(" right ", right);
        console.log(" obj ", obj);

        right++;
    }


    return max;
}



// console.log("  abcadbcbb ", longestSubstring('abcadbcbb'));
// console.log("  abcabcbb ", longestSubstring('abcabcbb'));
console.log("  abba ", longestSubstring('abba'));

