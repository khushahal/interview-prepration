/*


First, it's important to clarify that the problem you've described is a unique and excellent exercise. While it doesn't have an official name on LeetCode, it tests a very common and advanced pattern. The technique of using a post-order traversal where a function both modifies a node and returns a calculated value is nearly identical to the logic required for "Hard" problems like:

LeetCode 124. Binary Tree Maximum Path Sum: This problem requires a recursive function that returns the maximum path sum upwards to a parent, while also updating a global variable for the overall maximum path sum found anywhere in the tree. This dual-purpose recursion is the same pattern we use here.

Why Post-Order Traversal is Essential
The problem creates a dependency: to calculate a parent's new value, we must first know the total sums of its children's subtrees. The traversal order is critical because of this dependency.

Pre-order (Root → Left → Right): This "top-down" approach fails. When visiting the parent first, we haven't yet processed its children. We simply don't have the information needed (leftSubtreeSum and rightSubtreeSum) to perform the calculation.

In-order (Left → Root → Right): This also fails. When we visit the parent, we've only processed the left child. We would know the leftSubtreeSum but would still be missing the rightSubtreeSum.

Post-order (Left → Right → Root): This "bottom-up" approach is the only correct way. It guarantees that we visit a parent node only after we have completely finished visiting and calculating the sums for its entire left and right subtrees. This ensures that when we arrive at the parent, the required sums are available for us to use.

Final Solution for Your Custom Problem
Problem Rules:

A node's value is replaced by the sum of all original values in its left subtree plus the sum of all original values in its right subtree.

A leaf node's new value becomes 0.

Input: 
   1
 2.    3
4        5


outut:
     14
4         5 
4.        5



*/


/**
 * Definition for a binary tree node.
 */
class TreeNode {
  constructor(value = 0, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

/**
 * Solves the custom tree problem based on the final rules.
 * @param {TreeNode} root
 * @return {TreeNode}
 */
const solveCustomTreeProblem = function(root) {

  /**
   * Performs a post-order traversal.
   * Returns the sum of all original node values in the subtree.
   * Modifies non-leaf nodes' values in place.
   * @param {TreeNode | null} node
   * @returns {number} - The total sum of the original subtree.
   */
  const postOrderSum = (node) => {
    // An empty subtree has a sum of 0.
    if (node === null) {
      return 0;
    }

    // Leaf Node Rule: If a node is a leaf, do not change its value.
    // Return its value as the sum of its own subtree.
    if (node.left === null && node.right === null) {
      return node.value;
    }

    // Non-Leaf Node Rule:
    const originalValue = node.value;

    // Get the total sum of the original left and right subtrees.
    const leftSubtreeSum = postOrderSum(node.left);
    const rightSubtreeSum = postOrderSum(node.right);

    // Replace the non-leaf node's value with the sum of its subtrees.
    node.value = leftSubtreeSum + rightSubtreeSum;


    console.log(" return the total sume ",  node.value + originalValue);
    // Return the total sum of this entire original subtree for the parent.
    return node.value + originalValue;
  };

  postOrderSum(root);
  return root;
};


// --- Input Tree ---
const root = new TreeNode(1);
root.left = new TreeNode(2);
root.right = new TreeNode(3);
root.left.left = new TreeNode(4);
root.right.right = new TreeNode(5);

// --- Run the function ---
const modifiedTreeRoot = solveCustomTreeProblem(root);

// --- Resulting Tree Structure ---
/*
      14
     /  \
    4    5
   /      \
  0        0
*/

// --- Console Output ---
console.log(JSON.stringify(modifiedTreeRoot, null, 2));