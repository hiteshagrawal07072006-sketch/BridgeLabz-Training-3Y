// Q8: Event delegation and preventDefault()

const list = document.getElementById("list");
let itemCount = 3;

// One listener on the parent handles clicks on existing and future list items.
list.addEventListener("click", function (e) {
    if (e.target.tagName === "LI") {
        console.log("Clicked:", e.target.innerText);
        e.target.style.backgroundColor = "lightyellow";
    }
});

document.getElementById("addItem").addEventListener("click", function () {
    itemCount++;
    const li = document.createElement("li");
    li.textContent = "Item " + itemCount;
    list.appendChild(li);
});

document.getElementById("sampleLink").addEventListener("click", function (e) {
    e.preventDefault(); // Stops the browser from opening the link.
    document.getElementById("message").textContent =
        "Default link navigation was prevented.";
});
