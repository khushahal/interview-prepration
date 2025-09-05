/**
 * LeetCode Problem Reference:
 * While there isn't a direct 1-to-1 problem with this exact output, the logic is
 * fundamental to many grid/matrix traversal problems. It's most similar in concept to jagged arrays
 *
 * ---
 *
 * Time Complexity: O(R * C_max)
 * - R is the number of rows (the number of sub-arrays).
 * - C_max is the length of the longest row.
 * The algorithm must check every cell in the conceptual grid formed by the number of
 * rows and the length of the longest row, making this the most efficient possible time.
 *
 * Space Complexity: O(N)
 * - N is the total number of elements across all sub-arrays.
 * The `result` array stores every single element from the input, so the space
 * required is directly proportional to the total number of elements.
 *
 * ---
 *
 * Interleaves the elements of a 2D array column by column.
 * It iterates through the columns, picking an element from each row
 * until all elements from all rows are included.
 *
 * @param {Array<Array<any>>} arr The 2D array to process.
 * @returns {Array<any>} A new 1D array with the elements interleaved.
 */
function interleave2DArray(arr) {
  // Handle empty or invalid input
  if (!arr || arr.length === 0) {
    return [];
  }

  // 1. Find the length of the longest subarray.
  // We use map to get an array of all lengths, then spread them into Math.max.
  const maxLength = Math.max(...arr.map(subArray => subArray.length));

  // 2. Initialize the result array.
  const result = [];

  // 3. Loop through the "columns" (from 0 to maxLength - 1).
  for (let i = 0; i < maxLength; i++) {
    // 4. For each column, loop through the "rows" (the subarrays).
    for (let j = 0; j < arr.length; j++) {
      // 5. Check if the current row has an element at this column index.
      if (arr[j][i] !== undefined) {
        // If it exists, push it to our result.
        result.push(arr[j][i]);
      }
    }
  }

  return result;
}

// --- Test with the provided input ---
const input = [
  ['A', 'B', 'C', 'D'],
  ['a', 'b', 'c'],
  [1, 2, 3, 4, 5, 6]
];

const output = interleave2DArray(input);

console.log(output);
// Expected output: ['A', 'a', 1, 'B', 'b', 2, 'C', 'c', 3, 'D', 4, 5, 6]
