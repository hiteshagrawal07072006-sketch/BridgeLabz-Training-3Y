
/* =====================================
   1. TYPES OF FUNCTIONS
===================================== */

// Function Declaration
function greetUser(name) {
    return "Hello " + name;
}

// Function Expression
const multiply = function(a, b) {
    return a * b;
};

// Arrow Function
const add = (a, b) => a + b;

// Anonymous Function
const anonymous = function() {
    return "This is an Anonymous Function";
};

// IIFE
(function() {
    console.log("IIFE executed immediately!");
})();


function functionDemo() {

    let output = "";

    output += "Function Declaration: " + greetUser("John") + "\n";

    output += "Function Expression: " + multiply(5, 4) + "\n";

    output += "Arrow Function: " + add(10, 20) + "\n";

    output += "Anonymous Function: " + anonymous();

    document.getElementById("functionOutput").textContent = output;
}


/* =====================================
   2. HIGHER ORDER FUNCTIONS & CALLBACKS
===================================== */

// Higher Order Function
function greetUserWithCallback(callback, name) {
    return callback(name);
}

// Callback Function
function hello(name) {
    return "Welcome " + name;
}

function callbackDemo() {

    let result = greetUserWithCallback(hello, "John");

    // map() as a Higher Order Function
    let numbers = [1, 2, 3, 4, 5];

    let squares = numbers.map(function(num) {
        return num * num;
    });

    document.getElementById("callbackOutput").textContent =
        "Callback Result: " + result +
        "\nSquares using map(): " + squares;
}


/* =====================================
   3. CLOSURES
===================================== */

function createCounter() {

    let count = 0;

    return function() {

        count++;

        return count;

    };

}

const counter = createCounter();

function increaseCounter() {

    let value = counter();

    document.getElementById("counterOutput").textContent =
        "Counter: " + value;

}


/* =====================================
   4. DEFAULT & REST PARAMETERS
===================================== */

// Default Parameters
function greet(name = "Guest") {

    return "Hello " + name;

}

// Rest Parameters
function sum(...numbers) {

    return numbers.reduce((a, b) => a + b, 0);

}

function parameterDemo() {

    let output = "";

    output += greet() + "\n";

    output += greet("John") + "\n";

    output += "Sum: " + sum(10, 20, 30, 40);

    document.getElementById("parameterOutput").textContent = output;

}


/* =====================================
   5. FUNCTION CURRYING
===================================== */

function addNumbers(a) {

    return function(b) {

        return a + b;

    };

}

function curryingDemo() {

    let result = addNumbers(5)(10);

    document.getElementById("curryingOutput").textContent =
        "5 + 10 = " + result;

}


/* =====================================
   6. FUNCTION CHAINING
===================================== */

class Calculator {

    constructor(value = 0) {

        this.value = value;

    }

    add(num) {

        this.value += num;

        return this;

    }

    multiply(num) {

        this.value *= num;

        return this;

    }

    print() {

        return this.value;

    }

}

function chainingDemo() {

    const result = new Calculator(10)
        .add(5)
        .multiply(4)
        .print();

    document.getElementById("chainingOutput").textContent =
        "Final Result: " + result;

}


/* =====================================
   7. FUNCTION CONSTRUCTOR
===================================== */

function constructorDemo() {

    const addFunction = new Function("a", "b", "return a + b;");

    let result = addFunction(10, 20);

    document.getElementById("constructorOutput").textContent =
        "Addition using Function Constructor: " + result;

}


/* =====================================
   8. PROTOTYPE & CONSTRUCTOR FUNCTIONS
===================================== */

// Constructor Function
function Person(name, age) {

    this.name = name;

    this.age = age;

}

// Adding Method to Prototype
Person.prototype.greet = function() {

    return "Hello, I am " + this.name;

};

// Creating Objects
const person1 = new Person("Amit", 21);

const person2 = new Person("Riya", 22);


function prototypeDemo() {

    let output = "";

    output += person1.greet() + "\n";

    output += person2.greet() + "\n";

    output += "Shared Method: " +
        (person1.greet === person2.greet);

    document.getElementById("prototypeOutput").textContent = output;

}


/* =====================================
   9. PROTOTYPE INHERITANCE
===================================== */

// Parent Constructor
function Animal(name) {

    this.name = name;

}

// Parent Prototype Method
Animal.prototype.eat = function() {

    return this.name + " is eating";

};


// Child Constructor
function Dog(name, breed) {

    Animal.call(this, name);

    this.breed = breed;

}

// Inherit Parent Prototype
Dog.prototype = Object.create(Animal.prototype);

Dog.prototype.constructor = Dog;


// Child Prototype Method
Dog.prototype.bark = function() {

    return this.name + " is barking";

};


function inheritanceDemo() {

    const dog1 = new Dog("Tommy", "Labrador");

    let output = "";

    output += dog1.eat() + "\n";

    output += dog1.bark() + "\n";

    output += "Breed: " + dog1.breed;

    document.getElementById("inheritanceOutput").textContent = output;

}


/* =====================================
   10. ES6 CLASSES & STATIC METHODS
===================================== */

// ES6 Class
class StudentClass {

    constructor(name, age) {

        this.name = name;

        this.age = age;

    }

    display() {

        return this.name + " - " + this.age;

    }

}


// Static Method
class MathUtils {

    static add(a, b) {

        return a + b;

    }

}


function classDemo() {

    const s1 = new StudentClass("John", 22);

    let output = "";

    output += "Student: " + s1.display() + "\n";

    output += "Static Addition: " + MathUtils.add(5, 3);

    document.getElementById("classOutput").textContent = output;

}


/* =====================================
   11. ONLINE LEARNING SYSTEM
===================================== */

// Welcome Function
function welcomeStudent(name) {

    return `Welcome, ${name}, to LearnHub!`;

}


// Function Expression with Default Parameter
const calculateTotalPrice = function(price, taxRate = 0.18) {

    return price + price * taxRate;

};


// Arrow Function
const courseSummary = (name, price) => {

    return `Course: ${name}, Price: ₹${price}`;

};


// Course Data
const courses = [

    { name: "ReactJS", price: 2000 },

    { name: "NodeJS", price: 2500 },

    { name: "JavaScript", price: 1500 }

];


// Higher Order Function
function applyDiscount(courseList, discountFn) {

    return courseList.map(course => discountFn(course));

}


// Discount Callback
const discountFn = course => ({

    ...course,

    price: course.price * 0.9

});


// Closure for Enrollment Counter
function enrollmentCounter() {

    let count = 0;

    return function() {

        count++;

        return count;

    };

}

const enrollCount = enrollmentCounter();


// Constructor Function for Student
function Student(name, course) {

    this.name = name;

    this.course = course;

}


// Prototype Method
Student.prototype.displayDetails = function() {

    return `${this.name} enrolled in ${this.course}`;

};


// Premium Student Inheritance
function PremiumStudent(name, course, membership) {

    Student.call(this, name, course);

    this.membership = membership;

}

PremiumStudent.prototype = Object.create(Student.prototype);

PremiumStudent.prototype.constructor = PremiumStudent;

PremiumStudent.prototype.getBenefits = function() {

    return `${this.name} has ${this.membership} membership benefits!`;

};


// ES6 Course Class
class Course {

    constructor(title, duration, price) {

        this.title = title;

        this.duration = duration;

        this.price = price;

    }

    showCourse() {

        return `${this.title} (${this.duration}) - ₹${this.price}`;

    }

}


// Inheritance using ES6 Classes
class OnlineCourse extends Course {

    constructor(title, duration, price, instructor) {

        super(title, duration, price);

        this.instructor = instructor;

    }

    courseInfo() {

        return "Instructor: " + this.instructor;

    }

}


// Static Method
class CourseUtil {

    static averagePrice(courseArray) {

        const total = courseArray.reduce((sum, c) => sum + c.price, 0);

        return total / courseArray.length;

    }

}


// Store Registered Students
let registeredStudents = [];


// Display Courses
function displayCourses() {

    const output = document.getElementById("courseOutput");

    output.innerHTML = "";

    const discounted = applyDiscount(courses, discountFn);

    discounted.forEach(course => {

        const card = document.createElement("div");

        card.className = "course-card";

        card.innerHTML =
            "<b>" + course.name + "</b>" +
            "<br>Original Price: ₹" +
            courses.find(c => c.name === course.name).price +
            "<br>Discounted Price: ₹" + course.price +
            "<br>" + courseSummary(course.name, course.price);

        output.appendChild(card);

    });

}


// Enroll Student
function enrollStudent() {

    const name = document.getElementById("studentName").value.trim();

    const course = document.getElementById("courseName").value.trim();

    if (name === "" || course === "") {

        alert("Please fill all fields!");

        return;

    }

    const student = new Student(name, course);

    registeredStudents.push(student);

    const count = enrollCount();

    document.getElementById("enrollmentOutput").textContent =
        welcomeStudent(name) +
        " Total Enrollments: " + count;

    displayStudents();

    document.getElementById("studentName").value = "";

    document.getElementById("courseName").value = "";

}


// Display Registered Students
function displayStudents() {

    const output = document.getElementById("registeredOutput");

    output.innerHTML = "";

    registeredStudents.forEach(student => {

        const card = document.createElement("div");

        card.className = "student-card";

        card.textContent = student.displayDetails();

        output.appendChild(card);

    });

}


// Calculate Average Course Price
function showAverage() {

    const average = CourseUtil.averagePrice(courses);

    document.getElementById("averageOutput").textContent =
        "Average Course Price: ₹" + average;

}


// Create Online Course Object
const jsCourse = new OnlineCourse(
    "JavaScript Mastery",
    "6 Weeks",
    2999,
    "Ram Singh"
);

console.log(jsCourse.showCourse());

console.log(jsCourse.courseInfo());


// Initialize Course Display
displayCourses();
