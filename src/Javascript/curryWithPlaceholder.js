/*






/* basic curriend function and will be called until we dont have the same length of arguments.
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    } else {
      return function (...clonedArgs2) {
        return curried.apply(this, args.concat(clonedArgs2));
      };
    }
  };
}


This is a follow-up on 1. implement curry()
A placeholder lets you skip an argument for now, and provide it later.

please implement curry() which also supports placeholder.

Here is an example
const  join = (a, b, c) => {
   return `${a}_${b}_${c}`
}
const curriedJoin = curry(join)
const _ = curry.placeholder
curriedJoin(1, 2, 3) // '1_2_3'
curriedJoin(_, 2)(1, 3) // '1_2_3'
curriedJoin(_, _, _)(1)(_, 3)(2) // '1_2_3'

Note:- 
We should not maintaint the array outside the curried function.
All the argument should not be mutate inside the curried function as well because it will create issue if we call the curried called function multiple times.
*/

/**
 * Returns a curried version of the given function.
 * The curried version can be called with the same number of arguments
 * as the original function, but can also be called with fewer arguments,
 * in which case it will return a function that takes more arguments.
 * If the curried version is called with the special curry.placeholder argument,
 * it will not count as one of the arguments.
 * @param {function} fn - The function to curry.
 * @returns {function} The curried function.
 */
function curry(fn) {
  const placeholder = curry.placeholder;

  return function curried(...args) {
    //find the actual length of the arguments
    const argsWithData = args.filter((arg) => arg !== placeholder);
    if (argsWithData.length === fn.length) {
      return fn(...argsWithData);
    }

    return (...args2) => {
      //Replace the placeholder with next argument
      let clonedArgs2 = [...args2];
      let initialIndex = 0;
      for (let i = 0; i < args.length; i++) {
        if (args[i] === placeholder) {
          args[i] = clonedArgs2[initialIndex];
          initialIndex++;
        }
      }

      //Fill the rest of the arguments
      args.push(...clonedArgs2.slice(initialIndex, clonedArgs2.length));
      return curried(...args);
    };
  };
}

const join = (a, b, c) => {
  return `${a}_${b}_${c}`;
};
const curriedJoin = curry(join);
const _ = curry.placeholder;

console.log(_, " _ ", curry);

console.log(curriedJoin(1, 2, 3)); // '1_2_3'
console.log(" second: ", curriedJoin(_, 2)(1, 3)); // '1_2_3'
console.log("Third ", curriedJoin(_, _, _)(1)(_, 3)(2)); // '1_2_3'
console.log("fourth ", curriedJoin(_, _, _)(3)(_, 2)(1)); // '3_2_1'
