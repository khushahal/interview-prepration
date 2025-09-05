/*
Odd Even Linked List
This problem requires you to reorder a linked list so that all nodes with odd values appear before all nodes with even values. The relative order within the odd and even groups must be preserved.

The most efficient solution is to partition the list into two separate lists—one for odd nodes and one for even nodes—and then link them.

Initialize Pointers: Create two dummy head nodes, oddHead and evenHead, to serve as starting points for your two lists. You'll also need two "tail" pointers, oddTail and evenTail, to track the end of each list.

Iterate and Partition: Traverse the original list node by node. For each node, check its value:

If it's odd, append it to the odd list: oddTail.next = currentNode; oddTail = oddTail.next;

If it's even, append it to the even list: evenTail.next = currentNode; evenTail = evenTail.next;

Combine Lists: After the loop, connect the tail of the odd list to the head of the even list's actual nodes (oddTail.next = evenHead.next).

Terminate: Crucially, terminate the end of the new combined list by setting the even tail's next pointer to null (evenTail.next = null). This prevents cycles.

The head of your final, reordered list will be oddHead.next.

Time Complexity: O(N), as you iterate through the list once.

Space Complexity: O(1), because you only use a few extra pointers, not new nodes.


*/