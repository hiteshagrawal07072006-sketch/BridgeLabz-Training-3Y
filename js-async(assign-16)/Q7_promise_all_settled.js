// Q7: Promise.allSettled() for profile, posts and messages

function fetchModule(moduleName, delay) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.35) {
                reject(new Error(moduleName + " could not be loaded."));
            } else {
                resolve(moduleName + " loaded successfully.");
            }
        }, delay);
    });
}

async function loadDashboard() {
    const startTime = Date.now();

    const results = await Promise.allSettled([
        fetchModule("Profile", 1000),
        fetchModule("Posts", 1500),
        fetchModule("Messages", 2000)
    ]);

    console.log("Dashboard loading report:");

    results.forEach((result, index) => {
        const moduleNames = ["Profile", "Posts", "Messages"];

        if (result.status === "fulfilled") {
            console.log(moduleNames[index] + ": SUCCESS - " + result.value);
        } else {
            console.log(moduleNames[index] + ": FAILED - " + result.reason.message);
        }
    });

    const elapsedTime = Date.now() - startTime;
    console.log("Total elapsed time:", elapsedTime, "ms");
}

loadDashboard().catch(error => console.error(error));
