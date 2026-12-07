
class Payment {
    pay() {
        throw new Error("Method must be implemented");
    }
}

class UpiPayment extends Payment {
    pay() {
        return "Payment completed using UPI";
    }
}

class CardPayment extends Payment {
    pay() {
        return "Payment completed using Card";
    }
}

function run() {
    const p1 = new UpiPayment();
    const p2 = new CardPayment();

    document.getElementById("output").innerHTML =
        p1.pay() + "<br>" + p2.pay();
}
