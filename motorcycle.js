"use strict"

// import the parent class here
const { Vehicle, Customer } = require("./vehicle");

// Initialize a class Motorcycle from Vehicle here
class Motorcycle extends Vehicle {
    constructor(brand, model, frameType = "Tubular Frame"){
        super(brand, model, 100000);
        this.frameType = frameType
    }

  rent() {
    let random = Math.floor(Math.random() * (20 - 5 + 1) + 5);

    let i = 0;
    while (i < random) {
      this.customers.push(new MotorcycleCustomer());
      i++;
    }
  }

  increasingAge() {
    if (this.condition > 0) {
      this.age++;

      let decrease = Math.floor(Math.random() * (40 - 10 + 1) + 10);

      this.condition -= decrease;

      if (this.condition < 0) {
        this.condition = 0;
      }
    }
  }
}

// Initialize a class MotorcycleCustomer from Customer here
class MotorcycleCustomer extends Customer {

}

// Driver code.
let motorcycle = new Motorcycle(
  "Honda",
  "Vario",
);

motorcycle.condition = 95;
motorcycle.frameType = 'Double-Cradle Frame';

console.log('Motorcycle rental is open! :smile:');

do {
    motorcycle.increasingAge();
    motorcycle.rent();
    motorcycle.calculate();
    console.log(`[Age ${motorcycle.age} Report] Condition = ${motorcycle.condition}% | ${motorcycle.report}`);
    motorcycle.resetReport();
} while (motorcycle.condition > 0);

console.log('The motorcycle has met its end. :sad:');