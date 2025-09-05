/*


In problem 14. Implement a general memoization function, you are asked to implement a memo function without space concern.

But in reality, it could be a problem if cache bloats.

You might need to restrict the cache capacity, just like memoize-one , it only remembers the latest arguments and result.

Please implement your own memoizeOne(), it takes 2 arguments

target function
(optional) a equality check function to compare current and last arguments
Default equality check function should be a shallow comparison on array items with strict equal ===.






*/




/**
 * Creates a function that memoizes the result of `fn`. It only caches the result
 * of the most recent call.
 * @param {Function} fn The function to have its output memoized.
 * @param {Function} [isEqual] The equality comparison function for arguments.
 * @returns {Function} Returns the new memoized function.
 */
function memoizeOne(fn, isEqual) {
  // Use a provided equality check or the default shallow array comparison.
  const equal = isEqual || ((newArgs, oldArgs) => {
    if (newArgs.length !== oldArgs.length) {
      return false;
    }
    for (let i = 0; i < newArgs.length; i++) {
      if (newArgs[i] !== oldArgs[i]) {
        return false;
      }
    }
    return true;
  });
  
  // State variables held in the closure.
  let lastArgs = [];
  let lastResult = null;
  let lastThis = null;
  let isFirstCall = true;

  // The returned memoized function.
  return function(...newArgs) {
    // On the first call, or if the `this` context or arguments have changed,
    // re-calculate the result.
    if (isFirstCall || this !== lastThis || !equal(newArgs, lastArgs)) {
      lastResult = fn.apply(this, newArgs);
      lastThis = this;
      lastArgs = newArgs;
      isFirstCall = false;
    }
    
    return lastResult;
  };
}



// const func = (...args) => args
// const memoed = memoizeOne(func)

// console.log(memoed(1)) // [1]
// console.log(memoed(1, 2)) // [1, 2]
// console.log(memoed(1, 2,3)) // [1, 2,3]



let callCount = 0
function funcThis(b){
  callCount += 1
  return `${this.a}_${b}`
}
const memoedContext = memoizeOne(funcThis)
const a = {
  a: 1,
  memoedContext
}
const b = {
  a: 2,
  memoedContext
}


console.log(callCount, 'callcount    ',a.memoedContext(2)); // 1_2
console.log(callCount, 'callcount    ',a.memoedContext(2)); // 1_2 // 1

console.log(callCount, 'callcount    ',a.memoedContext(3)); // 1_3 // 2

console.log(callCount, 'callcount    ',a.memoedContext(3)); // 1_3 // 2

console.log(callCount, 'callcount    ',b.memoedContext(3)); // 2_3 // 3
