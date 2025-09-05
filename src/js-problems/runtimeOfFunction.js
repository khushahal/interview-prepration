// Create a function that measures the performance of another function. It should accept in any function as its first parameter and return the runtime for this function.

export const TestFnOne = () =>
    new Promise((resolve) => {
        const output = [];
        for (let i = 0; i < 30000; i++) {
            output.push({ id: i, randomNumber: Math.round(Math.random() * 1000) });
        }
        resolve(output);
    });
 
export const TestFnTwo = () => {
    const output = new Array(50000).fill(null);
    for (let i = 0; i < output.length; i++) {
        output[i] = { id: i, randomNumber: Math.round(Math.random() * 1000) };
    }
    return output;
};
 
export const TestFnThree = () =>
    new Promise((resolve) => {
        const output = [];
        for (let i = 0; i < 100000; i++) {
            output.push({ id: i, randomNumber: Math.round(Math.random() * 1000) });
        }
        resolve(output);
    });
    


// then if a function is taking more then a threshold like 50 ms then it should throw error in between. 





// Performance measurement function
async function measurePerformance(fn, ...args) {
  const start = performance.now();
  const result = fn(...args);
  // Handle async functions (Promises)
  const end = performance.now();
  if (result instanceof Promise) {
    await result;
    return performance.now() - start;
  }
  // Handle sync functions
  return end - start;
}

// Function to measure and export runtimes for multiple functions
async function measureAllFunctions(functions) {
  const results = {};
  for (const [fnName, fn] of Object.entries(functions)) {
    const runtime = await measurePerformance(fn);
    results[fnName] = runtime;
  }
  return results;
}



// Export the performance measurement results
export async function getPerformanceResults() {
  const functions = {
    TestFnOne,
    TestFnTwo,
    TestFnThree,
  };
  return await measureAllFunctions(functions);
}

// Example usage (for testing in a Node.js environment)
(async () => {
  const results = await getPerformanceResults();
  console.log("Performance Results (in milliseconds):");
  for (const [fnName, runtime] of Object.entries(results)) {
    console.log(`${fnName}: ${runtime.toFixed(3)} ms`);
  }
})();