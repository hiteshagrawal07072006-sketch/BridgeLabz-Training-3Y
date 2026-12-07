
class Product {
    constructor(name, price) {
        this.name = name;
        this._price = price;
    }

    get price() {
        return this._price;
    }

    set price(value) {
        if (value < 0) {
            throw new Error("Price cannot be negative");
        }

        this._price = value;
    }
}

function run() {
    const p1 = new Product("Keyboard", 1200);

    p1.price = 999;

    document.getElementById("output").innerHTML =
        p1.name + " Price: ₹" + p1.price;
}
