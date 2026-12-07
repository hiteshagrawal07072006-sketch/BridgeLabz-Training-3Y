
class Animal {
    speak() {
        return "Animal makes a sound";
    }
}

class Dog extends Animal {
    speak() {
        return "Dog barks: Woof!";
    }
}

class Cat extends Animal {
    speak() {
        return "Cat meows: Meow!";
    }
}

function run() {
    const animals = [
        new Animal(),
        new Dog(),
        new Cat()
    ];

    document.getElementById("output").innerHTML =
        animals.map(a => a.speak()).join("<br>");
}
