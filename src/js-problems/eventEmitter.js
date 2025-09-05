/**
 * @class EventEmitter
 * @description A class for implementing the event-driven, publish-subscribe pattern in JavaScript.
 * It allows objects to emit named events that cause listener functions to be called.
 */
class EventEmitter {
  /**
   * Initializes a new EventEmitter instance.
   * Internally, it uses a Map to store event names as keys and an array of listener functions as values.
   */
  constructor() {
    this._events = new Map();
  }

  /**
   * Adds a listener function to the end of the listeners array for the specified event.
   * No checks are made to see if the listener has already been added. Multiple calls passing
   * the same combination of eventName and listener will result in the listener being added multiple times.
   * @param {string | symbol} eventName - The name of the event.
   * @param {Function} listener - The callback function to be executed when the event is emitted.
   * @returns {this} - Returns a reference to the EventEmitter, so that calls can be chained.
   */
  on(eventName, listener) {
    if (typeof listener !== 'function') {
      throw new Error('The event listener must be a function.');
    }

    // Get the existing listeners for this event, or create a new array if none exist.
    if (!this._events.has(eventName)) {
      this._events.set(eventName, []);
    }

    // Add the new listener to the array.
    this._events.get(eventName).push(listener);

    return this;
  }

  /**
   * Alias for `on(eventName, listener)`.
   * @param {string | symbol} eventName - The name of the event.
   * @param {Function} listener - The callback function.
   * @returns {this}
   */
  addListener(eventName, listener) {
    return this.on(eventName, listener);
  }

  /**
   * Synchronously calls each of the listeners registered for the event named eventName,
   * in the order they were registered, passing the supplied arguments to each.
   * @param {string | symbol} eventName - The name of the event to emit.
   * @param {...*} args - Arguments to pass to the listener functions.
   * @returns {boolean} - Returns true if the event had listeners, false otherwise.
   */
  emit(eventName, ...args) {
    if (this._events.has(eventName)) {
      // Create a shallow copy of the listeners array.
      // This is a crucial defensive measure. If a listener removes itself or another
      // listener during its execution, it won't disrupt this loop.
      const listeners = [...this._events.get(eventName)];

      for (const listener of listeners) {
        try {
          // Use .apply() to pass the arguments to the listener function.
          listener.apply(this, args);
        } catch (e) {
          console.error(`Error in event listener for event "${String(eventName)}":`, e);
        }
      }
      return true;
    }
    return false;
  }

  /**
   * Removes the specified listener from the listener array for the event named eventName.
   * It uses strict reference equality (===) to find the listener to remove.
   * @param {string | symbol} eventName - The name of the event.
   * @param {Function} listener - The listener function to remove.
   * @returns {this} - Returns a reference to the EventEmitter, so that calls can be chained.
   */
  off(eventName, listener) {
    if (!this._events.has(eventName)) {
      return this;
    }

    const listeners = this._events.get(eventName);

    // Find the listener to remove. We also check for `l.original` to correctly
    // remove listeners attached with `once()`.
    const index = listeners.findIndex(l => l === listener || l.original === listener);

    if (index !== -1) {
      listeners.splice(index, 1);
      // If no listeners remain for this event, delete the event entry itself.
      if (listeners.length === 0) {
        this._events.delete(eventName);
      }
    }

    return this;
  }

  /**
   * Alias for `off(eventName, listener)`.
   * @param {string | symbol} eventName - The name of the event.
   * @param {Function} listener - The listener function to remove.
   * @returns {this}
   */
  removeListener(eventName, listener) {
    return this.off(eventName, listener);
  }

  /**
   * Adds a one-time listener function for the event named eventName.
   * The next time eventName is triggered, this listener is removed and then invoked.
   * @param {string | symbol} eventName - The name of the event.
   * @param {Function} listener - The callback function.
   * @returns {this}
   */
  once(eventName, listener) {
    if (typeof listener !== 'function') {
      throw new Error('The event listener must be a function.');
    }

    // Create a wrapper function that will call the original listener
    // and then remove itself.
    const onceWrapper = (...args) => {
      // First, remove the listener so it doesn't fire again.
      this.off(eventName, onceWrapper);
      // Then, execute the original listener with the correct context and arguments.
      listener.apply(this, args);
    };

    // Store a reference to the original listener on the wrapper.
    // This allows a user to remove a `once` listener by passing the original
    // listener function to `off()` before it has fired.
    onceWrapper.original = listener;

    this.on(eventName, onceWrapper);

    return this;
  }

  /**
   * Removes all listeners, or those of the specified eventName.
   * @param {string | symbol} [eventName] - The name of the event. If omitted, all listeners for all events are removed.
   * @returns {this}
   */
  removeAllListeners(eventName) {
    if (eventName) {
      // Remove all listeners for a specific event.
      this._events.delete(eventName);
    } else {
      // Remove all listeners for all events.
      this._events.clear();
    }
    return this;
  }

  /**
   * Returns the number of listeners listening to the event named eventName.
   * @param {string | symbol} eventName - The name of the event.
   * @returns {number} - The number of listeners for the event.
   */
  listenerCount(eventName) {
    return this._events.has(eventName) ? this._events.get(eventName).length : 0;
  }

  /**
   * Returns an array listing the events for which the emitter has registered listeners.
   * @returns {Array<string | symbol>} - An array of event names.
   */
  eventNames() {
    return Array.from(this._events.keys());
  }
}



//Note:- ANononomus function is not going to be cattered and will not remove the listener. 
// so we can use some object return from on to remove those like RX does/
// HTML also follow the same to not catter to anonomus function in remove.


// --- Example Usage ---

// 1. Create an instance of the EventEmitter
const myEmitter = new EventEmitter();

// 2. Define some listener functions
const dataHandler = (payload) => {
  console.log('Event "data" received with payload:', payload);
};

const statusHandler = (status) => {
  console.log(`Event "status" received: The status is now "${status}". This runs only once.`);
};

// 3. Register listeners
myEmitter.on('data', dataHandler);
myEmitter.on('data', (payload) => {
  console.log('Another listener for "data":', payload.message.toUpperCase());
});
myEmitter.once('status', statusHandler);


console.log('--- Emitting events for the first time ---');
// 4. Emit events
myEmitter.emit('data', { id: 123, message: 'Hello World' });
myEmitter.emit('status', 'processing');

console.log('\n--- Emitting events for the second time ---');
// 5. Emit again to see which listeners run
myEmitter.emit('data', { id: 456, message: 'Events are cool' });
// The 'status' event will not trigger its listener again because it was registered with `once`.
myEmitter.emit('status', 'completed');


console.log('\n--- Inspecting the emitter ---');
// 6. Check current listeners
console.log('Current event names:', myEmitter.eventNames()); // Should be ['data', 'status'] before the 'once' listener is removed
console.log('Number of "data" listeners:', myEmitter.listenerCount('data')); // Should be 2
console.log('Number of "status" listeners:', myEmitter.listenerCount('status')); // Should be 0 now


console.log('\n--- Removing a listener ---');
// 7. Remove a specific listener
myEmitter.off('data', dataHandler);
console.log('Removed dataHandler. New count of "data" listeners:', myEmitter.listenerCount('data')); // Should be 1

// 8. Emit 'data' again to confirm removal
myEmitter.emit('data', { id: 789, message: 'Final message' }); // Only the second 'data' listener will run


console.log('\n--- Removing all listeners ---');
// 9. Remove all listeners for the 'data' event
myEmitter.removeAllListeners('data');
console.log('Number of "data" listeners after removeAllListeners:', myEmitter.listenerCount('data')); // Should be 0
