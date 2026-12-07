// Q6: Event object properties - target, type, clientX and clientY

document.getElementById("eventBtn").addEventListener("click", function (e) {
    console.log("Event target:", e.target);
    console.log("Event type:", e.type);
    console.log("Mouse X:", e.clientX);
    console.log("Mouse Y:", e.clientY);

    document.getElementById("details").textContent =
        "Event: " + e.type + " | Mouse position: X=" + e.clientX + ", Y=" + e.clientY;
});
