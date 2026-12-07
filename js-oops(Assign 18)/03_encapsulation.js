
class BankAccount {
    #balance = 0;

    deposit(amount) {
        if (amount > 0) {
            this.#balance += amount;
        }
    }

    getBalance() {
        return this.#balance;
    }
}

function run() {
    const account = new BankAccount();

    account.deposit(500);
    account.deposit(250);

    document.getElementById("output").innerHTML =
        "Current Balance: ₹" + account.getBalance();
}
