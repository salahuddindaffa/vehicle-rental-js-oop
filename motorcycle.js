"use strict"
// import the parent class here

// Initialize a class Motorcycle from Vehicle here

// Initialize a class MotorcycleCustomer from Customer here

// Driver code.
let motorcycle; // create Instance from the vehicle above in a variable `Motorcycle`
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
