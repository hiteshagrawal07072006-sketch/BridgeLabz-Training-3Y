
class LibraryItem {
    constructor(title, year) {
        this.title = title;
        this.year = year;
    }

    details() {
        return this.title + " (" + this.year + ")";
    }
}

class Book extends LibraryItem {
    #isIssued = false;

    constructor(title, year, author) {
        super(title, year);
        this.author = author;
    }

    get isIssued() {
        return this.#isIssued;
    }

    issue() {
        if (this.#isIssued) {
            return this.title + " is already issued.";
        }

        this.#isIssued = true;
        return this.title + " issued successfully.";
    }

    returnBook() {
        this.#isIssued = false;
        return this.title + " returned successfully.";
    }

    details() {
        return super.details() + " by " + this.author +
            " | " + (this.#isIssued ? "Issued" : "Available");
    }
}

const books = [
    new Book("The Alchemist", 1988, "Paulo Coelho"),
    new Book("Wings of Fire", 1999, "A. P. J. Abdul Kalam"),
    new Book("Atomic Habits", 2018, "James Clear")
];

function run() {

    const message = books[0].issue();

    const available = books.filter(
        book => !book.isIssued
    );

    const titles = books.map(
        book => book.title
    );

    document.getElementById("output").innerHTML =
        message +
        "<br><br>ALL BOOKS:<br>" +
        books.map(b => b.details()).join("<br>") +
        "<br><br>AVAILABLE BOOKS:<br>" +
        available.map(b => b.title).join(", ") +
        "<br><br>BOOK TITLES:<br>" +
        titles.join(", ");
}
