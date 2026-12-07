
const products = [
    { name: "Mouse", price: 500, stock: 12 },
    { name: "Keyboard", price: 1200, stock: 0 },
    { name: "Monitor", price: 8500, stock: 5 },
    { name: "USB Cable", price: 250, stock: 30 }
];

function run() {

    // map()
    const names = products.map(p => p.name);

    // filter()
    const available = products.filter(p => p.stock > 0);

    // reduce()
    const total = products.reduce(
        (sum, p) => sum + p.price * p.stock, 0
    );

    // find()
    const costly = products.find(p => p.price > 5000);

    // some()
    const outOfStock = products.some(p => p.stock === 0);

    // every()
    const allPriced = products.every(p => p.price > 0);

    // sort()
    const sorted = [...products].sort(
        (a, b) => a.price - b.price
    );

    document.getElementById("output").innerHTML =
        "MAP: " + names.join(", ") +
        "<br><br>FILTER: " +
        available.map(p => p.name).join(", ") +
        "<br><br>REDUCE: ₹" + total +
        "<br><br>FIND: " + costly.name +
        "<br><br>SOME: " + outOfStock +
        "<br><br>EVERY: " + allPriced +
        "<br><br>SORT: " +
        sorted.map(p => p.name).join(", ");
}
