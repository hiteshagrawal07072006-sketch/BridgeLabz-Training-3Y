// Q2: Event Loop - Microtasks vs Macrotasks

console.log("1. Start");

setTimeout(() => {
    console.log("2. setTimeout callback (macrotask)");
}, 0);

Promise.resolve().then(() => {
    console.log("3. Promise callback (microtask)");
});

console.log("4. End");

// Expected output:
// 1. Start
// 4. End
// 3. Promise callback (microtask)
// 2. setTimeout callback (macrotask)
//
// Explanation:
// Synchronous code runs first.
// Promise .then() callbacks are microtasks.
// setTimeout callbacks are macrotasks.
// The event loop processes microtasks before the next macrotask.
