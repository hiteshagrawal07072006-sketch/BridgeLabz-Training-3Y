// Q5: Callback Hell vs Async/Await

function design(callback) {
    setTimeout(() => {
        console.log("1. Design completed");
        callback();
    }, 1000);
}

function build(callback) {
    setTimeout(() => {
        console.log("2. Build completed");
        callback();
    }, 1000);
}

function test(callback) {
    setTimeout(() => {
        console.log("3. Testing completed");
        callback();
    }, 1000);
}

function deploy(callback) {
    setTimeout(() => {
        console.log("4. Deployment completed");
        callback();
    }, 1000);
}

function celebrate(callback) {
    setTimeout(() => {
        console.log("5. Celebration time!");
        callback();
    }, 1000);
}

// Callback Hell: nested callbacks
console.log("Callback Hell version:");
design(() => {
    build(() => {
        test(() => {
            deploy(() => {
                celebrate(() => console.log("Project finished (callbacks)."));
            });
        });
    });
});

// Promise-based delay function
function waitOneSecond() {
    return new Promise(resolve => setTimeout(resolve, 1000));
}

// Async/Await version
async function completeProject() {
    console.log("\\nAsync/Await version:");

    await waitOneSecond();
    console.log("1. Design completed");

    await waitOneSecond();
    console.log("2. Build completed");

    await waitOneSecond();
    console.log("3. Testing completed");

    await waitOneSecond();
    console.log("4. Deployment completed");

    await waitOneSecond();
    console.log("5. Celebration time!");

    console.log("Project finished (async/await).");
}

// Run the async version after the callback version has finished.
setTimeout(completeProject, 5500);
