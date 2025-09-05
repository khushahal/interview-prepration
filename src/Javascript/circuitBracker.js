/*
A circuit breaker is a design pattern that helps to prevent cascading failures. Falling under the sustainable category, it is majorly used on the micro-services but can be implemented on the front-end side as well.

Imagine you are making an API call and the request keeps failing, rather than keep on bombarding the server, we can halt the request sending for a certain time. That is how a circuit breaker works.


*/


function circuitBreaker(fn, failureCount, timeThreshold){





    return (...args)=>{

        fn(...args);
    }
}



// test function
const testFunction = () => {
  let count = 0;
  
  return function(){
    count++;
    if(count < 4){
      throw "failed";
    }else{
      return "hello";
    }
  }
};


const f = testFunction();
let c = circuitBreaker(f, 3, 500)


console.log(c()); //error
console.log(c()); //error
console.log(c()); //error

//service will be halted for next 500ms;

console.log(c()); //service unavailable
console.log(c()); //service unavailable



//service available after 500ms

setTimeout(()=>{
    console.log(c()); //hello
}, 500);