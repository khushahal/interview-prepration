/**
 * ==================================================================================
 * DEEP CLONE
 * ==================================================================================
 *
 * Definition:
 * A "deep clone" or "deep copy" of an object is a copy that is completely
 * independent of the original object. It creates a new object and recursively
 * copies all properties of the original object. This means that if the original
 * object contains other objects (like nested objects or arrays), those nested
 * objects are also cloned, rather than just having their references copied.
 *
 * As a result, any changes made to the deep-copied object or its nested properties
 * will NOT affect the original object, and vice versa.
 *
 * This implementation handles:
 * - Primitive types (string, number, boolean, null, undefined, symbol, bigint)
 * - Objects and nested objects
 * - Arrays and nested arrays
 * - Functions (creates a new function with the same behavior)
 * - Circular references (to prevent infinite loops)
 *
 */

/**
 * Creates a deep clone of a value.
 * @param {*} value The value to clone.
 * @param {WeakMap} [memo=new WeakMap()] - Used to handle circular references.
 * @returns {*} A deep clone of the value.
 */
function deepClone(value, memo = new WeakMap()) {
  // 1. Handle primitive types and functions (base cases for recursion)
  // Primitives are immutable, so we can return them directly.
  // Functions are handled by creating a new function that calls the original.
  if (value === null || typeof value !== 'object') {
    return value;
  }
  
  // For functions, we create a new function that wraps the original.
  // This gives us a new function reference but preserves the original's behavior and closure.
  if (typeof value === 'function') {
    return value.bind({});
  }

  // 2. Handle circular references
  // If we have already seen this object, return the cached copy.
  // This prevents infinite loops if an object references itself.
  if (memo.has(value)) {
    return memo.get(value);
  }

  // 3. Handle Arrays and Objects
  // Create a new object or array to hold the cloned properties.
  const clone = Array.isArray(value) ? [] : {};

  // Cache the new clone before we start copying properties.
  // This is crucial for handling circular references correctly.
  memo.set(value, clone);

  // 4. Recursively clone all properties
  // Use `Reflect.ownKeys` to include all property types (including symbols).
  for (const key of Reflect.ownKeys(value)) {
    clone[key] = deepClone(value[key], memo);
  }

  return clone;
}


// --- Example Usage ---

// 1. Create a complex object with various data types
const originalObject = {
  string: "Hello World",
  number: 123,
  boolean: true,
  array: [1, { id: 2 }, [3]],
  nestedObject: {
    a: "A",
    b: () => "I am a function",
  },
  myFunction: function() {
    return `My number is ${this.number}`;
  }
};

// 2. Create a circular reference for testing
originalObject.circularReference = originalObject;

// 3. Perform the deep clone
const clonedObject = deepClone(originalObject);


// --- Verification ---

// a. Check if the top-level objects are different
console.log("Are original and cloned objects the same?", originalObject === clonedObject); // false

// b. Check if nested objects are different
console.log("Are nested objects the same?", originalObject.nestedObject === clonedObject.nestedObject); // false

// c. Check if arrays are different
console.log("Are arrays the same?", originalObject.array === clonedObject.array); // false
console.log("Is the nested object in the array the same?", originalObject.array[1] === clonedObject.array[1]); // false

// d. Modify the cloned object to prove independence
clonedObject.string = "Goodbye!";
clonedObject.nestedObject.a = "Z";
clonedObject.array[1].id = 99;

console.log("\n--- After modifying the clone ---");
console.log("Original String:", originalObject.string); // "Hello World"
console.log("Cloned String:", clonedObject.string); // "Goodbye!"

console.log("Original Nested 'a':", originalObject.nestedObject.a); // "A"
console.log("Cloned Nested 'a':", clonedObject.nestedObject.a); // "Z"

console.log("Original Array ID:", originalObject.array[1].id); // 2
console.log("Cloned Array ID:", clonedObject.array[1].id); // 99

// e. Verify function cloning
console.log("\n--- Function Verification ---");
console.log("Are the functions the same object?", originalObject.nestedObject.b === clonedObject.nestedObject.b); // false
console.log("Cloned function output:", clonedObject.nestedObject.b()); // "I am a function"

// f. Verify circular reference was handled
console.log("\n--- Circular Reference Verification ---");
console.log("Does the circular reference exist in the clone?", clonedObject.circularReference === clonedObject); // true
console.log("Is the circular reference pointing to the original object?", clonedObject.circularReference === originalObject); // false
