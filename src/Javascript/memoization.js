/*
Memoization is a common technique to boost performance. If you use React, you definitely have used React.memo before.

Memoization is also commonly used in algorithm problem, when you have a recursion solution, in most cases, you can improve it by memoization, and then you might be able to get a Dynamic Programming approach.

So could you implement a general memo() function, which caches the result once called, so when same arguments are passed in, the result will be returned right away.

const func = (arg1, arg2) => {
  return arg1 + arg2
}
const memoed = memo(func)
memoed(1, 2) 
// 3, func is called
memoed(1, 2) 
// 3 is returned right away without calling func
memoed(1, 3)
// 4, new arguments, so func is called
The arguments are arbitrary, so memo should accept an extra resolver parameter, which is used to generate the cache key, like what _.memoize() does.

const memoed = memo(func, () => 'samekey')
memoed(1, 2) 
// 3, func is called, 3 is cached with key 'samekey'
memoed(1, 2) 
// 3, since key is the same, 3 is returned without calling func
memoed(1, 3) 
// 3, since key is the same, 3 is returned without calling func
Default cache key could be just Array.from(arguments).join('_')

note

It is a trade-off of space for time, so if you use this in an interview, please do analyze how much space it might cost.







*/



function memo(func, resolver) {
  // your code here
  function m(cache){

    console.log(" cache ", cache);

    return function (...args){

      const key = resolver ? resolver(...args): Array.from(args).join('_');

      console.log(key, args, " cache ", cache);
      console.log(this, 'this');

      if(cache[key]){
        return cache[key]
      }

      const v = func.apply(this, args);

      cache[key] = v;


       console.log(v, " cache after updating", cache);

       return v;
    }
  }
//used this because it should keep unique chache for each initiation.
  return m({})
}


// let callCount = 0

// const func = (a, b) => {
//   callCount += 1
//   return a + b
// }
// const memoed = memo(func, (a, b) => (a + b) % 2 === 0 ? 'even' : 'odd')
// memoed(1, 2) // callcount = 1
// console.log(" callcount ", callCount);

// memoed(1, 4) //callcount = 1

// console.log(" callcount ", callCount);

// memoed(1, 3) //callcount = 2
// memoed(11, 31) //callcount = 2

// console.log(" callcount ", callCount);




//Using the context in the function
function funcThis(b){
  return `${this.a}_${b}`
}
const memoedContext = memo(funcThis)
const a = {
  a: 1,
  memoedContext
}


console.log(a.memoedContext(2)); // 1_2
