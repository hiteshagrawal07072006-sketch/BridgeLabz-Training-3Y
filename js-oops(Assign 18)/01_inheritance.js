
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    introduce() {
        return `I am ${this.name}, age ${this.age}.`;
    }
}

class Student extends Person {
    constructor(name, age, course) {
        super(name, age);
        this.course = course;
    }

    study() {
        return `${this.name} is studying ${this.course}.`;
    }
}

function run() {
    const s1 = new Student("Aarav", 20, "JavaScript");

    document.getElementById("output").innerHTML =
        s1.introduce() + "<br>" + s1.study();
}
