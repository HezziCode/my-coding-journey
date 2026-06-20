"use strict";
// OOP is stand for Object Oriented Programming
// Object Oriented Programming is a programming paradigm that uses objects && classes to organize code.
const car = {
    company: "BMW",
    model: "X5",
    year: 2024,
    color: "Black",
    engine: "V8"
};
class Car {
    model;
    color;
    engine;
    wheels;
    trackerNumber;
    constructor(m, c, e, w, t) {
        this.model = m;
        this.color = c;
        this.engine = e;
        this.wheels = w;
        this.trackerNumber = Math.random().toString(36).slice(2);
    }
    getCarDetails() {
        console.log(`Model: ${this.model}, Color: ${this.color}, Engine: ${this.engine}, Wheels: ${this.wheels}`);
    }
}
const mehran = new Car("Mehran", "White", "800", 4, 123456);
const toyota = new Car("toyata", "Black", "1800", 4, 34567);
const civic = new Car("Civic", "Gray", "2000", 4, 45342);
console.log(mehran.model);
console.log(toyota.model);
console.log(civic.model);
mehran.getCarDetails();
civic.getCarDetails();
toyota.getCarDetails();
console.log(mehran);
console.log("--------------------------------------------");
const humanBody = {
    name: "Hussain",
    age: 24,
    eyeColor: "Brown",
    gender: "Male"
};
class Human {
    name;
    age;
    eyeColor;
    gender;
    constructor(n, a, e, g) {
        this.name = n;
        this.age = a;
        this.eyeColor = e;
        this.gender = g;
    }
    getHumanDetails() {
        console.log((`Name: ${this.name}, Age: ${this.age}, Eye Color: ${this.eyeColor}, Gender: ${this.gender}`));
    }
}
let Adult = new Human("Hussain", 24, "Brown", "Male");
let Teenager = new Human("Fahad", 16, "Black", "Male");
let Baby = new Human("Zehra", 3, "Gray", "Female");
console.log(Adult.name);
console.log(Teenager.name);
console.log(Baby.name);
Adult.getHumanDetails();
Teenager.getHumanDetails();
Baby.getHumanDetails();
console.log("----------------------------------------------------------------");
