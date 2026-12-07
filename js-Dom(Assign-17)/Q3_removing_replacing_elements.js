// Q3: remove(), removeChild(), replaceChild()

const parent = document.getElementById("parent");

document.getElementById("removeBtn").addEventListener("click", function () {
    const first = document.getElementById("first");
    if (first) first.remove();
});

document.getElementById("removeChildBtn").addEventListener("click", function () {
    const second = document.getElementById("second");
    if (second) parent.removeChild(second);
});

document.getElementById("replaceBtn").addEventListener("click", function () {
    const oldElement = document.getElementById("first");
    if (oldElement) {
        const newElement = document.createElement("p");
        newElement.id = "first";
        newElement.textContent = "This paragraph replaced the old one.";
        parent.replaceChild(newElement, oldElement);
    }
});
