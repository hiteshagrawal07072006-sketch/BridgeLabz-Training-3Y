// Q9: Predict the output and understand the Event Loop

console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

Promise.resolve().then(() => {
    console.log("C");
});

console.log("D");

Promise.resolve().then(() => {
    console.log("E");
});

setTimeout(() => {
    console.log("F");
}, 0);

// Expected output:
// A
// D
// C
// E
// B
// F
//
// Explanation:
// A and D run first because they are synchronous.
// C and E run next because Promise callbacks are microtasks.
// B and F run last because setTimeout callbacks are macrotasks.
// Microtasks are processed before the event loop moves to the next macrotask.
