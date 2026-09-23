class Employee {

    constructor(id, name, basicSalary) {
        this.id = id;
        this.name = name;
        this.basicSalary = basicSalary;
    }
    calculateSalary() {
        return this.basicSalary;
    }
} 
class Manager extends Employee {

    constructor(id, name, basicSalary, incentive) {

        super(id, name, basicSalary);

        this.incentive = incentive;
    }

    calculateSalary() {
        return this.basicSalary + this.incentive;
    }
}
let emp1 = new Employee(101, "Tushar", 30000);
let manager1 = new Manager(102, "Rahul", 50000, 10000);
console.log("Employee Salary:", emp1.calculateSalary());

console.log("Manager Salary:", manager1.calculateSalary());