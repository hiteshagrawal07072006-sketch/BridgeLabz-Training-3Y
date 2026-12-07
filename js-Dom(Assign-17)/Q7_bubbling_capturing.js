// Q7: Bubbling, capturing and stopPropagation()

const outer = document.getElementById("outer");
const middle = document.getElementById("middle");
const inner = document.getElementById("inner");

// Capturing handlers run from outer element towards the target.
outer.addEventListener("click", () => console.log("Outer - capturing"), true);
middle.addEventListener("click", () => console.log("Middle - capturing"), true);

// Bubbling handlers run from the target back towards outer elements.
inner.addEventListener("click", () => console.log("Inner - target"));
middle.addEventListener("click", () => console.log("Middle - bubbling"));
outer.addEventListener("click", () => console.log("Outer - bubbling"));

// Uncomment this listener to stop the event from bubbling beyond the button.
// inner.addEventListener("click", function (e) {
//     e.stopPropagation();
//     console.log("Propagation stopped at inner button.");
// });
