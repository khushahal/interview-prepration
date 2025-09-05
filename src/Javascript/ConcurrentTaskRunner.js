class TaskRunner {
    constructor(concurrency) {
      this.concurrency = concurrency; // Maximum number of concurrent tasks
      this.queue = []; // Queue to hold tasks waiting to be executed
      this.activeCount = 0; // Number of tasks currently running
    }
  
    // Method to add a new task to the runner
    push(task) {
      this.queue.push(task);
      this.runNext();
    }
  
    // Method to execute the next task in the queue
    runNext() {
      // If the number of active tasks is less than the concurrency limit and there are tasks in the queue
      if (this.activeCount < this.concurrency && this.queue.length > 0) {
        const task = this.queue.shift(); // Get the next task from the queue
        this.activeCount++; // Increment the count of active tasks
        task().then(() => {
          this.activeCount--; // Decrement the count of active tasks upon task completion
          this.runNext(); // Recursively execute the next task
        });
      }
    }
  }
  
  // Example usage:
  
  // Simulated asynchronous task
  const exampleTask = (id) => () =>
    new Promise((resolve) => {
      console.log(`Starting task ${id}`);
      setTimeout(() => {
        console.log(`Completed task ${id}`);
        resolve();
      }, Math.random() * 2000);
    });
  
  const runner = new TaskRunner(3); // Allow up to 3 concurrent tasks
  
  // Adding 10 tasks to the runner
  for (let i = 1; i <= 10; i++) {
    runner.push(exampleTask(i));
  }
  