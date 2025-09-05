/**
 * =================================================================
 * Problem Description
 * =================================================================
 * You have `n` versions of a program, and you are given an API
 * `isBad(version)` which will return true if the version is bad.
 * Versions after a bad version are all supposed to be bad.
 *
 * Find and return the first bad version.
 *
 * Example:
 * If you have 500 revisions of a program, write a program that will
 * find and return the FIRST bad revision given a isBad(revision i) function.
 *
 * Notes:
 * - Inputs are all non-negative integers.
 * - If no bad version is found, return -1.
 * =================================================================
 */

/**
 * 
 * 
 * Answer.
This is a classic problem that's perfectly suited for a binary search algorithm. A linear scan from version 0 upwards would be too slow if you have a large number of versions.

The key insight is that the versions are sorted into a "good" and "bad" sequence (e.g., G, G, G, ..., B, B, B). Binary search allows you to find the boundary between these two groups very efficiently.



 */


function firstBadVersion(isBad) {
	// firstBadVersion receive a check function isBad
  // and should return a closure which accepts a version number(integer)
  return (version) => {
    // write your code to return the first bad version
    // if none found, return -1
    //follow the binary search  here


    let left = 0
    let right = version;
    let firstbad = -1;
    while(left <= right){
        let mid = left + Math.floor((right - left)/2);
        if(isBad(mid)){
            firstbad = mid;
            right = mid -1;
        } else {
            left = mid + 1;
        }
    }


    return firstbad;
  }
}




// --- Example Usage ---

// 1. Define a mock `isBad` function for testing.
//    Let's say we have 100 versions and the first bad one is 52.
const isBadVersion = (version) => version >= 52;

// 2. Create our search function by passing the `isBad` implementation.
const findFirstBadVersion = firstBadVersion(isBadVersion);

// 3. Run the function with the total number of versions.
const totalVersions = 100;
const result = findFirstBadVersion(totalVersions);

console.log(`Test Case 1: First bad version is at: ${result}`); // Expected output: 52