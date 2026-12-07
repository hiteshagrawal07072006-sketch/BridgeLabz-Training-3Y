// Q9: Complete DOM Todo App
// Concepts: selecting elements, creating nodes, appending, events,
// event object, event delegation, preventDefault() and remove().

const form = document.getElementById("todoForm");
const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");

form.addEventListener("submit", function (e) {
    e.preventDefault(); // Prevents the form from refreshing the page.

    const taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");
    const task = document.createElement("span");
    const deleteButton = document.createElement("button");

    task.textContent = taskText;
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("class", "delete-btn");
    deleteButton.setAttribute("type", "button");

    li.append(task, deleteButton);
    list.appendChild(li);

    input.value = "";
    input.focus();
});

// Event delegation: one click listener manages all Delete buttons.
list.addEventListener("click", function (e) {
    console.log("Event target:", e.target);
    console.log("Event type:", e.type);

    if (e.target.classList.contains("delete-btn")) {
        e.target.parentElement.remove();
    }
});
