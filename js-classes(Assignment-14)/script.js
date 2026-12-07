
/* =================================
   1. JAVASCRIPT OBJECTS
================================= */

function objectDemo() {

    // Object Literal
    const student = {
        name: "John",
        age: 21,
        course: "B.Tech",

        greet: function() {
            return "Hello " + this.name;
        }
    };

    delete student.course;

    // Using new Object()
    const car = new Object();
    car.brand = "Tesla";
    car.model = "Model X";

    // Constructor Function
    function Person(name, age) {
        this.name = name;
        this.age = age;
    }

    const p1 = new Person("Riya", 22);

    // ES6 Class
    class User {
        constructor(name, email) {
            this.name = name;
            this.email = email;
        }

        display() {
            return this.name + " - " + this.email;
        }
    }

    const u1 = new User("John", "john@gmail.com");

    // Object.create()
    const parent = {
        greet: function() {
            return "Hello from Parent";
        }
    };

    const child = Object.create(parent);
    child.name = "Child";

    // JSON
    const jsonString = '{"name":"Sam","age":20}';
    const jsonObject = JSON.parse(jsonString);

    document.getElementById("objectOutput").textContent =
        "Object Literal: " + student.greet() +
        "\nCar Object: " + car.brand +
        "\nConstructor Function: " + p1.name +
        "\nES6 Class: " + u1.display() +
        "\nObject.create(): " + child.greet() +
        "\nJSON Object: " + jsonObject.name;
}


/* =================================
   2. NESTED OBJECTS & DESTRUCTURING
================================= */

function nestedDemo() {

    const user = {
        id: 101,

        profile: {
            username: "John",

            contact: {
                email: "john@gmail.com"
            }
        }
    };

    const {
        profile: {
            username,
            contact: { email }
        }
    } = user;

    document.getElementById("nestedOutput").textContent =
        "Username: " + username +
        "\nEmail: " + email;
}


/* =================================
   3. OBJECT CLONING & METHODS
================================= */

function cloneDemo() {

    let obj1 = {
        a: 1,
        b: 2
    };

    // Spread Operator
    let obj2 = {
        ...obj1,
        c: 3
    };

    document.getElementById("cloneOutput").textContent =
        "Object Keys: " + Object.keys(obj2) +
        "\nObject Values: " + Object.values(obj2) +
        "\nObject Entries: " + JSON.stringify(Object.entries(obj2)) +
        "\nCloned Object: " + JSON.stringify(obj2);
}


/* =================================
   4. LOGIN FORM VALIDATION
================================= */

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(e) {

    e.preventDefault();

    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    const output = document.getElementById("loginOutput");

    if (user === "" || pass === "") {

        output.textContent = "All fields are required!";

    }

    else if (pass.length < 6) {

        output.textContent = "Password must be at least 6 characters!";

    }

    else {

        output.textContent = "Login Successful!";

        loginForm.reset();

    }

});


/* =================================
   5. REGULAR EXPRESSIONS
================================= */

// Email Validation
function validateEmail() {

    const email = document.getElementById("email").value;

    const pattern = /^[\w.-]+@[a-zA-Z0-9-]+\.[a-zA-Z]{2,}$/;

    if (pattern.test(email)) {

        document.getElementById("regexOutput").textContent =
            "Valid Email!";

    }

    else {

        document.getElementById("regexOutput").textContent =
            "Invalid Email!";

    }
}


// Phone Validation
function validatePhone() {

    const phone = document.getElementById("phone").value;

    const pattern = /^[6-9]\d{9}$/;

    if (pattern.test(phone)) {

        document.getElementById("regexOutput").textContent =
            "Valid Phone Number!";

    }

    else {

        document.getElementById("regexOutput").textContent =
            "Invalid Phone Number!";

    }
}


/* =================================
   6. STUDENT REGISTRATION
================================= */

class Student {

    constructor(name, email, age) {

        this.name = name;
        this.email = email;
        this.age = age;

    }

}

let students = [];

const regForm = document.getElementById("regForm");

regForm.addEventListener("submit", function(e) {

    e.preventDefault();

    let name = document.getElementById("name").value.trim();

    let email = document.getElementById("studentEmail").value.trim();

    let age = Number(document.getElementById("age").value);

    const emailPattern = /^[^ ]+@[^ ]+\.[a-zA-Z]{2,}$/;

    if (name === "") {

        alert("Please enter your name!");
        return;

    }

    if (!emailPattern.test(email)) {

        alert("Invalid Email!");
        return;

    }

    if (age < 1 || age > 100) {

        alert("Please enter a valid age!");
        return;

    }

    let newStudent = new Student(name, email, age);

    students.push(newStudent);

    displayStudents();

    regForm.reset();

});


// Display Registered Students
function displayStudents() {

    let output = document.getElementById("studentOutput");

    output.innerHTML = "";

    for (let s of students) {

        let card = document.createElement("div");

        card.className = "student-card";

        card.innerHTML =
            "<b>Name:</b> " + s.name +
            "<br><b>Email:</b> " + s.email +
            "<br><b>Age:</b> " + s.age;

        output.appendChild(card);

    }

}
