// Q5: Mouse, keyboard and form/input events; addEventListener()

const button = document.getElementById("clickBtn");
const input = document.getElementById("nameInput");
const output = document.getElementById("output");

button.addEventListener("click", function () {
    output.textContent = "Button clicked!";
});

button.addEventListener("dblclick", function () {
    output.textContent = "Button double-clicked!";
});

button.addEventListener("mouseover", function () {
    button.style.backgroundColor = "lightgreen";
});

button.addEventListener("mouseout", function () {
    button.style.backgroundColor = "";
});

input.addEventListener("input", function () {
    output.textContent = "You typed: " + input.value;
});

input.addEventListener("keydown", function (event) {
    console.log("Key pressed:", event.key);
});
