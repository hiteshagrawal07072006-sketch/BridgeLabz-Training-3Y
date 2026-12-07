// Q4: Promise.all() and Promise.race()

function getServerResponse(serverName, delay) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.2) {
                reject(new Error(serverName + " failed to respond."));
            } else {
                resolve(serverName + " response received");
            }
        }, delay);
    });
}

const serverA = getServerResponse("Server A", 2000);
const serverB = getServerResponse("Server B", 3000);

// Promise.all waits for all promises to fulfill.
// It rejects if any one promise rejects.
Promise.all([serverA, serverB])
    .then(results => console.log("Promise.all:", results))
    .catch(error => console.error("Promise.all error:", error.message));

// Promise.race settles with the first promise that settles,
// whether that result is fulfilled or rejected.
Promise.race([serverA, serverB])
    .then(result => console.log("Promise.race:", result))
    .catch(error => console.error("Promise.race error:", error.message));
