// Problem Statement: You are given an array of ‘N’ integers. You need to find the length of the longest sequence which contains the consecutive elements.
// Example 1:

// Input: [100, 200, 1, 3, 2, 4]

// Output: 4

// Explanation: The longest consecutive subsequence is 1, 2, 3, and 4.

// Input: [3, 8, 5, 7, 6]

// Output: 4

// Explanation: The longest consecutive subsequence is 5, 6, 7, and 8.

/**
 * 
 * 
 * Solution :- 
 */


function longestSubSequence(arr){
    let set = new Set(arr);
 
    if(arr.length === 0 ){
        return 0;
    }

    if(arr.length === 1){
        return 1;
    }

     
    let max = 0;

    for(let i=0; i<arr.length; i++){
        let cur = 1;

        if(set.has(arr[i]-1)) {
            cur = 1;
        } else {
            
            while(set.has(cur)){
                
            }
        }

  
        max = Math.max(max, cur);          

    }



}



console.log('100, 200, 1, 3, 2, 4]', longestSubSequence([100, 200, 1, 3, 2, 4]));
