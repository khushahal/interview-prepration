//pollyfill of setInterval



function mySetInverval(cb, delay=0){
    
    console.log(" inside the set Interval ");

    const intervalMap = new Map(); // Stores interval references


    let id = 0; // Generate unique ID this will be uniqe for all the maps.


    const timeout = ()=>{
        console.log(" inside the timeout ", intervalMap.has(id));
      
        if (!intervalMap.has(id)) return; // Stop if cleared

        //execute the  cb.
        cb(...arguments);

        intervalMap.set(id, setTimeout(timeout, delay)); // Schedule next execution

        console.log('map values ', [...intervalMap.values()]);
    }


    //schedule the very first and to get id of timeout.
    intervalMap.set(id, setTimeout(timeout, delay)); // Start execution

 
    const  clearMyInterval = (timerId)=>{
        console.log(" cleared interval is called ", timerId, intervalMap.has(timerId), intervalMap.delete(timerId));
        if (intervalMap.has(timerId)) {
            clearTimeout(intervalMap.get(timerId)); // Clear timeout
            intervalMap.delete(timerId); // Remove from map
          }
    }


  return { id, clearMyInterval};
}




// let count= 0;
// let { id, clearMyInterval } = mySetInverval(()=>{
//     count++;

//     if(count >= 3){
//         clearMyInterval(id);
//     }
//     console.log(id, 'current time', Date.now());
// }, 1000);





let intervalId = 0; // Unique ID tracker
const intervalMap = new Map(); // Stores interval references

function setIntervalPolyfill(callback, delay) {
  let id = ++intervalId; // Generate unique ID

  function run() {
    if (!intervalMap.has(id)) return; // Stop if cleared
    callback();
    intervalMap.set(id, setTimeout(run, delay)); // Schedule next execution
  }

  intervalMap.set(id, setTimeout(run, delay)); // Start execution
  return id;
}

function clearIntervalPolyfill(id) {
  if (intervalMap.has(id)) {
    clearTimeout(intervalMap.get(id)); // Clear timeout
    intervalMap.delete(id); // Remove from map
  }
}

// Usage Example
const id = setIntervalPolyfill(() => console.log("Hello!"), 1000);

// Stop after 5 seconds
setTimeout(() => clearIntervalPolyfill(id), 5000);

