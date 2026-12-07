// Q2: createElement(), createTextNode(), appendChild(), append(), prepend(), insertBefore()

const container = document.getElementById("container");
document.getElementById("addBtn").addEventListener("click", function () {
    const newDiv = document.createElement("div");
    const text = document.createTextNode("Created with createTextNode()");
    newDiv.appendChild(text);
    newDiv.style.padding = "8px";
    newDiv.style.backgroundColor = "lightblue";

    // Add at the end
    container.appendChild(newDiv);

    // Add content at the beginning
    const first = document.createElement("p");
    first.textContent = "Added at the beginning using prepend()";
    container.prepend(first);

    // append() can add text and elements together
    const note = document.createElement("span");
    note.textContent = " Added using append().";
    container.append(note, " This is text added with append().");

    // Insert a new element before the first child
    const inserted = document.createElement("h3");
    inserted.textContent = "Inserted using insertBefore()";
    container.insertBefore(inserted, container.children[1]);
});
