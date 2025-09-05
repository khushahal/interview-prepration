/*
How would you implement a shuffle() ?

When passed with an array, it should modify the array inline to generate a randomly picked permutation at the same probability.

for an array like this:

const arr = [1, 2, 3, 4]
there would be possibly 4! = 24 permutations

let arr = [1, 2, 3];

shuffle(arr);
// arr = [3, 2, 1]

shuffle(arr);
// arr = [2, 1, 3]

shuffle(arr);
// arr = [3, 1, 2]
// ...
All element orders should have an equal probability. For instance, [1,2,3] can be reordered as [1,2,3] or [1,3,2] or [3,1,2] etc, with equal probability of each case.



To shuffle an array in JavaScript, the most reliable and unbiased way is to use the Fisher–Yates Shuffle Algorithm (also known as the Knuth Shuffle).

At each step i from end to beginning:

You pick a random index j from 0 to i.

This gives each element a chance to appear in every position.

*/



function shuffle(array) {
  const result = [...array]; // avoid mutating original

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1)); // random index: 0 to i
    [result[i], result[j]] = [result[j], result[i]]; // swap
  }

  return result;
}
