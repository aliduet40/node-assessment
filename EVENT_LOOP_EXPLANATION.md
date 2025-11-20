# JavaScript Event Loop Explanation

In JavaScript, the execution order of code is determined by the **event loop**, which manages synchronous code, microtasks, and macrotasks. 

1. **Synchronous code** executes first, line by line. In the example, `console.log('1: Start')`, `console.log('4: Synchronous')`, and `console.log('7: End')` run immediately.

2. **Microtasks** include resolved Promises. They are queued in the **microtask queue** and executed **immediately after the synchronous code finishes**, before any macrotasks. Hence, `console.log('3: Promise 1')` and `console.log('6: Promise 2')` run next.

3. **Macrotasks** include `setTimeout` callbacks. They are executed after the synchronous code and microtasks complete. Therefore, `console.log('2: Timeout 0ms')` (0ms timeout) and `console.log('5: Timeout 10ms')` (10ms timeout) run last, in order of their timers.

This explains why the final output sequence is: synchronous logs → promise logs → setTimeout logs. The event loop ensures **microtasks always run before macrotasks**, even if a macrotask has a 0ms delay. Understanding this order is crucial for writing predictable asynchronous JavaScript code.

 
Pridicted Output in Sequence:
1: Start
4: Synchronous
7: End
3: Promise 1
6: Promise 2
2: Timeout 0ms
5: Timeout 10ms
