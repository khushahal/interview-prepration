/**
 * Represents a single node in the singly linked list.
 * Each node has a value and a pointer to the next node.
 */
class ListNode {
    constructor(val, next = null) {
        this.val = val;     // The data value stored in the node
        this.next = next;   // A pointer (reference) to the next node in the list, defaults to null
    }
}

/**
 * Represents a singly linked list.
 * Manages the head, tail, and size of the list, and provides methods
 * for common linked list operations.
 */

class LinkedList {
    constructor() {
        this.head = null; // The first node in the list
        this.tail = null; // The last node in the list (useful for O(1) append)
        this.size = 0;    // The number of nodes in the list
    }

    /**
     * Adds a new node with the given value to the end of the list.
     * Time Complexity: O(1) if tail is maintained, O(N) otherwise.
     * @param {*} value - The value to add to the list.
     * @returns {LinkedList} The current LinkedList instance for chaining.
     */
    append(value) {
        const newNode = new ListNode(value);

        if (!this.head) {
            // If the list is empty, the new node becomes both head and tail
            this.head = newNode;
            this.tail = newNode;
        } else {
            // If the list is not empty, append to the current tail and update tail
            this.tail.next = newNode;
            this.tail = newNode;
        }
        this.size++;
        return this; // Allows method chaining
    }

    /**
     * Adds a new node with the given value to the beginning of the list.
     * Time Complexity: O(1)
     * @param {*} value - The value to add to the list.
     * @returns {LinkedList} The current LinkedList instance for chaining.
     */
    prepend(value) {
        const newNode = new ListNode(value, this.head);

        this.head = newNode; // New node becomes the new head

        if (!this.tail) {
            // If the list was empty, this new node is also the tail
            this.tail = newNode;
        }
        this.size++;
        return this; // Allows method chaining
    }

    /**
     * Inserts a new node with the given value at a specific index.
     * Time Complexity: O(N) in worst case (inserting in the middle or end)
     * @param {*} value - The value to insert.
     * @param {number} index - The zero-based index at which to insert the node.
     * @returns {boolean} True if insertion was successful, false otherwise.
     */
    insert(value, index) {
        // Handle invalid index
        if (index < 0 || index > this.size) {
            console.error(`Error: Index out of bounds. Cannot insert at index ${index}.`);
            return false;
        }

        if (index === 0) {
            this.prepend(value);
            return true;
        }

        if (index === this.size) {
            this.append(value);
            return true;
        }

        const newNode = new ListNode(value);
        let current = this.head;
        let previous = null;
        let count = 0;

        // Traverse to the node *before* the insertion point
        while (count < index) {
            previous = current;
            current = current.next;
            count++;
        }

        // Perform the insertion
        previous.next = newNode;
        newNode.next = current;
        this.size++;
        return true;
    }

    /**
     * Retrieves the node at a specific index.
     * Time Complexity: O(N) in worst case.
     * @param {number} index - The zero-based index of the node to retrieve.
     * @returns {ListNode | null} The node at the specified index, or null if not found.
     */
    get(index) {
        if (index < 0 || index >= this.size) {
            return null; // Index out of bounds
        }

        let current = this.head;
        let count = 0;
        while (count < index) {
            current = current.next;
            count++;
        }
        return current;
    }

    /**
     * Removes the node at a specific index.
     * Time Complexity: O(N) in worst case.
     * @param {number} index - The zero-based index of the node to remove.
     * @returns {any | null} The value of the removed node, or null if nothing was removed.
     */
    remove(index) {
        if (index < 0 || index >= this.size) {
            console.error(`Error: Index out of bounds. Cannot remove at index ${index}.`);
            return null;
        }

        let removedValue = null;

        if (index === 0) {
            // Remove from head
            removedValue = this.head.val;
            this.head = this.head.next;
            if (!this.head) { // If list becomes empty
                this.tail = null;
            }
        } else {
            let current = this.head;
            let previous = null;
            let count = 0;

            // Traverse to the node *before* the node to be removed
            while (count < index) {
                previous = current;
                current = current.next;
                count++;
            }

            removedValue = current.val;
            previous.next = current.next; // Skip over the current node to remove it

            if (!current.next) {
                // If the removed node was the tail, update the tail
                this.tail = previous;
            }
        }
        this.size--;
        return removedValue;
    }

    /**
     * Searches for a node with a specific value.
     * Time Complexity: O(N) in worst case.
     * @param {*} value - The value to search for.
     * @returns {number} The index of the first occurrence of the value, or -1 if not found.
     */
    indexOf(value) {
        let current = this.head;
        let index = 0;
        while (current) {
            if (current.val === value) {
                return index;
            }
            current = current.next;
            index++;
        }
        return -1; // Value not found
    }

    /**
     * Clears all nodes from the list, making it empty.
     * Time Complexity: O(1)
     */
    clear() {
        this.head = null;
        this.tail = null;
        this.size = 0;
    }

    /**
     * Checks if the list is empty.
     * Time Complexity: O(1)
     * @returns {boolean} True if the list is empty, false otherwise.
     */
    isEmpty() {
        return this.size === 0;
    }

    /**
     * Converts the linked list to an array for easy visualization or debugging.
     * Time Complexity: O(N)
     * @returns {Array} An array containing the values of the nodes in order.
     */
    toArray() {
        const arr = [];
        let current = this.head;
        while (current) {
            arr.push(current.val);
            current = current.next;
        }
        return arr;
    }

    /**
     * Prints the linked list values to the console.
     * Time Complexity: O(N)
     */
    printList() {
        if (this.isEmpty()) {
            console.log("List is empty.");
        } else {
            console.log(this.toArray().join(" -> ") + " -> null");
        }
    }


    /**
     * Reverse the linked list
     */

    reverse() {
        if (this.isEmpty()) {
            console.log("List is empty.");
        } else {


            let prev = null;
            let next = this.head

            this.tail = next;
            while(next){
                let newNext = next.next;
                next.next = prev;

                prev = next;
                next = newNext;

                console.log(" next ", next);
                console.log(" prev ", prev);

            }

            this.head = prev;


            console.log(this.toArray().join(" -> ") + " -> null");
        }
    }
}

// --- Example Usage ---

console.log("--- Creating a new LinkedList ---");
const myList = new LinkedList();
console.log("Is list empty?", myList.isEmpty()); // true
console.log("List size:", myList.size);      // 0
myList.printList(); // List is empty.

console.log("\n--- Appending elements ---");
myList.append(10).append(20).append(30); // Chaining append calls
myList.printList(); // Expected: 10 -> 20 -> 30 -> null
console.log("List size:", myList.size);      // 3
console.log("Head:", myList.head.val);    // 10
console.log("Tail:", myList.tail.val);    // 30



console.log("reverse:", myList.reverse());   
myList.printList(); // Expected: 30 -> 20 -> 10 -> null


/*
console.log("\n--- Prepending elements ---");
myList.prepend(5);
myList.printList(); // Expected: 5 -> 10 -> 20 -> 30 -> null
console.log("List size:", myList.size);      // 4
console.log("Head:", myList.head.val);    // 5

console.log("\n--- Inserting elements ---");
myList.insert(15, 2); // Insert 15 at index 2
myList.printList(); // Expected: 5 -> 10 -> 15 -> 20 -> 30 -> null
console.log("List size:", myList.size);      // 5

myList.insert(25, 5); // Insert 25 at the end
myList.printList(); // Expected: 5 -> 10 -> 15 -> 20 -> 30 -> 25 -> null
console.log("List size:", myList.size);      // 6

myList.insert(0, 0); // Insert 0 at the beginning
myList.printList(); // Expected: 0 -> 5 -> 10 -> 15 -> 20 -> 30 -> 25 -> null
console.log("List size:", myList.size);      // 7

myList.insert(99, 10); // Invalid index
myList.printList(); // Should print error to console: Error: Index out of bounds...

console.log("\n--- Getting elements by index ---");
console.log("Node at index 0:", myList.get(0)?.val); // 0
console.log("Node at index 3:", myList.get(3)?.val); // 15
console.log("Node at index 6:", myList.get(6)?.val); // 25
console.log("Node at index 10:", myList.get(10)); // null

console.log("\n--- Searching for elements (indexOf) ---");
console.log("Index of 10:", myList.indexOf(10)); // 2
console.log("Index of 25:", myList.indexOf(25)); // 6
console.log("Index of 100:", myList.indexOf(100)); // -1

console.log("\n--- Removing elements ---");
console.log("Removed value at index 0:", myList.remove(0)); // 0
myList.printList(); // Expected: 5 -> 10 -> 15 -> 20 -> 30 -> 25 -> null
console.log("List size:", myList.size);      // 6

console.log("Removed value at index 4 (30):", myList.remove(4)); // 30
myList.printList(); // Expected: 5 -> 10 -> 15 -> 20 -> 25 -> null
console.log("List size:", myList.size);      // 5
console.log("Tail after removing 30:", myList.tail.val); // 25

console.log("Removed value at index 4 (25):", myList.remove(4)); // 25 (removing new tail)
myList.printList(); // Expected: 5 -> 10 -> 15 -> 20 -> null
console.log("List size:", myList.size);      // 4
console.log("Tail after removing 25:", myList.tail.val); // 20

console.log("Removed value at invalid index 10:", myList.remove(10)); // null, with error
myList.printList(); 

console.log("\n--- Clearing the list ---");
myList.clear();
console.log("Is list empty?", myList.isEmpty()); // true
console.log("List size:", myList.size);      // 0
myList.printList(); // List is empty.

*/
