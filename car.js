"use strict"

// import the parent class here
const { Vehicle, Customer } = require("./vehicle");

// Initialize a class Car from Vehicle here
class Car extends Vehicle {
  constructor(brand, model) {
    super(brand, model, 300000);
  }

  rent() {
    let i = 0;

    while (i < 15) {
      this.customers.push(new CarCustomer());
      i++;
    }
  }

}

// Initialize a class CarCustomer from Customer here
class CarCustomer extends Customer {

}

// Driver code.
let car = new Car(
  "Toyota",
  "Camry",
); // create Instance from the vehicle above in a variable `Car`

car.age = 5;

console.log('Car rental is open! :smile:');

do {
    car.increasingAge();
    car.rent();
    car.calculate();
    console.log(`[Age ${car.age} Report] Condition = ${car.condition}% | ${car.report}`);
    car.resetReport();
} while (car.condition > 0);

console.log('The car has met its end. :sad:');