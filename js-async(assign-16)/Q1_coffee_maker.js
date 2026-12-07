// Q1: Async Coffee Maker using Promises and .then() chaining

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function prepareBeans() {
    return wait(1000).then(() => {
        if (Math.random() < 0.2) throw new Error("Coffee beans are unavailable!");
        console.log("1. Coffee beans prepared.");
        return "Beans ready";
    });
}

function boilWater() {
    return wait(1500).then(() => {
        if (Math.random() < 0.2) throw new Error("Water could not be boiled!");
        console.log("2. Water boiled.");
        return "Hot water ready";
    });
}

function brewCoffee() {
    return wait(1200).then(() => {
        if (Math.random() < 0.2) throw new Error("Coffee brewing failed!");
        console.log("3. Coffee brewed successfully.");
        return "Coffee ready";
    });
}

prepareBeans()
    .then(boilWater)
    .then(brewCoffee)
    .then(message => console.log(message + ". Enjoy your coffee!"))
    .catch(error => console.error("Coffee maker error:", error.message));
