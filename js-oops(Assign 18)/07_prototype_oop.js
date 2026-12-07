
function Employee(name, role) {
    this.name = name;
    this.role = role;
}

Employee.prototype.describe = function() {
    return this.name + " works as " + this.role;
};

function run() {
    const e1 = new Employee("Riya", "Developer");
    const e2 = new Employee("Kabir", "Designer");

    document.getElementById("output").innerHTML =
        e1.describe() + "<br>" + e2.describe();
}
