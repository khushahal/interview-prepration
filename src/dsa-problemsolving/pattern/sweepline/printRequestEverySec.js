/*

The Sweep-Line Algorithm 🧹
This pattern is used for problems involving intervals or geometric shapes on a timeline or a plane. Instead of checking every single point in time, you only focus on the event points—the start and end points of your intervals.


The core idea is to:

Deconstruct intervals into start and end events.

Assign a value to each event (e.g., +1 for start, -1 for end).

Process all events in chronological order (the "sweep").

Maintain a running state (like active_count) as you process each event.

This approach is highly efficient because it reduces the problem's complexity from being proportional to the timeline's length to being proportional to the number of events, typically with a time complexity of O(NlogN) due to sorting the events.

Similar Problems
Here are some well-known problems that use the same sweep-line or interval-based pattern:

1. Meeting Rooms II
Problem: Given a list of meeting time intervals [[start, end], ...], find the minimum number of conference rooms required to accommodate all meetings.

Connection: This is almost identical to your problem. The "minimum number of rooms" is simply the maximum number of concurrent meetings, which is the peak value of your active_requests counter.

2. The Skyline Problem 🏢
Problem: Given the dimensions and locations of several rectangular buildings, determine the silhouette (skyline) they create when viewed from a distance.

Connection: The left and right edges of each building are the event points. As the sweep-line moves across them, you track the maximum height of the "active" buildings to form the skyline's key points.

3. Car Pooling 🚗
Problem: You are a driver with a car of a certain capacity. Given a list of trips [numPassengers, startLocation, endLocation], determine if you can complete all trips without ever exceeding the car's capacity.

Connection: Each trip is an interval. The start location is an event where passengers get in (+numPassengers), and the end location is an event where they get out (-numPassengers). You sweep across locations, ensuring the total passenger count never goes over capacity.



. Dashboard receiving log events in format (start_time, duration_seconds, request_id), print the number of active requests at every second.



Input

1 1 op_x

2 2 op_y. 4

3 2 op_z. 5

5 3 0p_m 8



Output

1 1

2 1

3 2

5 1

*/