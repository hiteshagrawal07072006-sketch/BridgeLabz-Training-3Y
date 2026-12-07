// Q8: Retry order submission up to 3 attempts

function submitOrder() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.5) {
                reject(new Error("Order submission failed."));
            } else {
                resolve("Order submitted successfully!");
            }
        }, 1000);
    });
}

async function placeOrder() {
    const maxAttempts = 3;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            console.log("Attempt", attempt, "of", maxAttempts);
            const result = await submitOrder();
            console.log(result);
            return;
        } catch (error) {
            console.log(error.message);

            if (attempt === maxAttempts) {
                throw new Error("Order failed after 3 attempts.");
            }

            console.log("Retrying...");
        }
    }
}

placeOrder()
    .catch(error => console.error("Final Error:", error.message));
