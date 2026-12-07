// Q1: Selecting HTML elements using DOM methods

const heading = document.getElementById("heading");
heading.style.color = "blue";

const items = document.getElementsByClassName("item");
console.log("Elements with class item:", items);
items[0].style.backgroundColor = "lightyellow";

const paragraphs = document.getElementsByTagName("p");
console.log("Number of paragraphs:", paragraphs.length);

const box = document.querySelector(".box");
box.style.border = "2px solid green";

const listItems = document.querySelectorAll("li");
listItems.forEach(item => {
    item.style.color = "purple";
});

document.getElementById("output").textContent =
    "Check the changed styles and browser console.";
