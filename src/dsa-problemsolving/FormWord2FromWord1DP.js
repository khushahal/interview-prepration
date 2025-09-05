// Given two strings word1 and word2, return the minimum number of operations required to convert word1 to word2. 
// You have the following three operations permitted on a word: 
// Insert a character 
// Delete a character 
// Replace a character


// Example 1:    5 — 3 => 3
// Input: word1 = "horse", word2 = "ros" 
// Output: 3 

// Explanation: 
// horse -> rorse (replace 'h' with 'r') 
// rorse -> rose (remove 'r') 
// rose -> ros (remove 'e')

// // word1 = “horeos” word2 =”ros”
// Output: 2 -> remove (h,o,e) -> 3

/*Answer :-  
Sub divide the problem in more short and take the the last one. 

Use the DP's bottom up approach.

https://www.youtube.com/watch?v=eMnyEDYGobA

Just try to follow the bottom up approach and try to find the logic in the table.

*/


function formWord(w1, w2){
    //create the DP mattirix of 2d array of size m+1 and n+1


    const m = w1.length;
    const n = w2.length;


    const dp = new Array(m+1).fill(null).map(()=>new Array(n+1).fill(0));

    console.log(" initial DP ", dp);

    //INitialise the first column of DP.

    for(let i=0; i<=m; i++){
        dp[i][0] = i;
    }

    for(let j=0; j<=n; j++){
        dp[0][j] = j;
    }
}



console.log(" formWord ()", formWord('abcab', 'eacb'));