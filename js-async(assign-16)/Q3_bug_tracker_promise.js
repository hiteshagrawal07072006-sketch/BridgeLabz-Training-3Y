// Q3: Convert callback-based bug fetcher into a Promise

function getBugs() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const failed = Math.random() < 0.3;

            if (failed) {
                reject(new Error("Could not fetch bugs from the server."));
            } else {
                const bugs = [
                    { id: 101, title: "Login button not working", status: "Open" },
                    { id: 102, title: "Page loads slowly", status: "In Progress" },
                    { id: 103, title: "Incorrect total amount", status: "Closed" }
                ];
                resolve(bugs);
            }
        }, 1500);
    });
}

getBugs()
    .then(bugs => {
        console.log("Bug list received:");
        console.table(bugs);
    })
    .catch(error => {
        console.error("Bug Tracker Error:", error.message);
    });
