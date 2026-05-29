"use strict"
// import the parent class here

// Initialize a class Car from Vehicle here

// Initialize a class CarCustomer from Customer here

// Driver code.
let car; // create Instance from the vehicle above in a variable `Car`
car.age = 5
console.log('Car rental is open! :smile:');
do {
    car.increasingAge();
    car.rent();
    car.calculate();
    console.log(`[Age ${car.age} Report] Condition = ${car.condition}% | ${car.report}`);
    car.resetReport();
} while (car.condition > 0);

console.log('The car has met its end. :sad:');
