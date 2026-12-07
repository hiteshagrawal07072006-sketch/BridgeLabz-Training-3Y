// Q10: Async Food Delivery Pipeline

function delay() {
    const time = Math.floor(Math.random() * 1000) + 1000; // 1-2 seconds
    return new Promise(resolve => setTimeout(resolve, time));
}

async function deliveryStep(stepName) {
    await delay();

    // 20% chance that the current step fails
    if (Math.random() < 0.2) {
        throw new Error(stepName + " failed.");
    }

    console.log(stepName + " completed successfully.");
}

async function deliverFood() {
    try {
        console.log("Food delivery process started.");

        await deliveryStep("1. Order placed");
        await deliveryStep("2. Restaurant accepted the order");
        await deliveryStep("3. Food preparation");
        await deliveryStep("4. Delivery partner picked up the food");
        await deliveryStep("5. Food delivered");

        console.log("Thank you for ordering!");
    } catch (error) {
        console.error("Delivery process stopped:", error.message);
    }
}

deliverFood();
