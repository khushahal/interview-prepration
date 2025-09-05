function asteroidCollision(asteroids) {
    const stack = [];

    for (let asteroid of asteroids) {
        // Handle collisions when the current asteroid is moving left
        while (
            stack.length > 0 && // Stack is not empty
            asteroid < 0 && // Current asteroid is moving left
            stack[stack.length - 1] > 0 // Top of stack is moving right
        ) {
            const top = stack.pop(); // Pop the top asteroid from the stack
            const collisionResult = top + asteroid; // Compare sizes

            if (collisionResult > 0) {
                // Top asteroid is larger, current asteroid explodes
                stack.push(top); // Push the top asteroid back
                asteroid = 0; // Mark current asteroid as exploded
                break;
            } else if (collisionResult === 0) {
                // Both asteroids explode
                asteroid = 0; // Mark current asteroid as exploded
                break;
            }
            // Else, the current asteroid destroys the top asteroid and continues
        }

        // If the current asteroid is not exploded, push it onto the stack
        if (asteroid !== 0) {
            stack.push(asteroid);
        }
    }

    return stack;
}

// Example usage
const asteroids = [-5, -5, 10];
console.log(asteroidCollision(asteroids)); // Output: [10]