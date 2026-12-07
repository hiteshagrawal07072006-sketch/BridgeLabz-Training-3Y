// Q4: getAttribute(), setAttribute(), hasAttribute(), removeAttribute()

const photo = document.getElementById("photo");
const message = document.getElementById("message");
const result = document.getElementById("result");

console.log("Original image source:", photo.getAttribute("src"));

document.getElementById("changeBtn").addEventListener("click", function () {
    photo.setAttribute("src", "https://placehold.co/180x100?text=Updated");
    message.setAttribute("class", "active");
    message.style.color = "green";
});

document.getElementById("checkBtn").addEventListener("click", function () {
    result.textContent = "Has class attribute? " + message.hasAttribute("class");
});

document.getElementById("removeBtn").addEventListener("click", function () {
    message.removeAttribute("class");
    message.style.color = "black";
    result.textContent = "Class attribute removed.";
});
