
class Calculator {
    static add(a, b) {
        return a + b;
    }

    static square(n) {
        return n * n;
    }
}

function run() {
    document.getElementById("output").innerHTML =
        "Addition: " + Calculator.add(12, 8) +
        "<br>Square: " + Calculator.square(5);
}
