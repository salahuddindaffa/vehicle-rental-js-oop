"use strict"

class Vehicle {
  #condition ;
  constructor(Brand,Model,Price, condition = 100, Age = 0) {

    this.Brand= Brand;
    this.Model = Model;
    this.Price = Price;

    this.#condition = condition;
    this.Age = Age;
    this.customers =[];
    this.totalRentDays = 0;
    this.totalRentCost = 0;
  
  }
  get condition (){
    return this.#condition
  }
  set condition(value){
    this.#condition = value
  }

  increasingAge() {
      //  switch(true){
      //   case  this.Age > 0:this.Age++
      //   break;
      //   case this.Age <= 0 : this.Age = 0
      //   break;
      //  }
      if(this.#condition > 0){
        this.Age++

        let descreas = Math.floor(Math.random() * (30 - 1 + 1) + 1)
        this.#condition -= descreas
        console.log(descreas);
        console.log(this.condition);
      }
      if(this.#condition <= 0 ){
        this.Age = 0
      }
  }
  

  rent() {
    
    if( this.condition < 0){
      return;
    }

    const Random =  Math.floor(Math.random() * (20 - 5 + 1) + 5)
    
    let i =0;
    while(i < Random){
      this.customers.push(new Customer());
      i++
    }
  }

  calculate() {
    this.totalRentDays = this.customers.length
    this.totalRentCost = this.totalRentDays * this.price
  }

  get report(){
      let good = 0;
      let bad = 0;
      
     let i =0;
     while(i < this.customers.length){
        if(this.customers[i].review === 'Good'){
          Good++
        }else{
          Bad++
        }
      i++
     }
    
      return `total rent days: ${this.totalRentDays}, total rent cost: ${this.totalRentCost}, reviews: ${this.customers.length}(${good} good, ${bad} bad)`;
  }

  

  resetReport() {
      this.customers = [];
      this.totalRentDays = 0;
      this.totalRentCost = 0;
  }

  
}

class Customer {
  constructor() {
     
   this.review = this.matRandom()


  }
  matRandom(){
    const Random =  Math.floor(Math.random() * 3 - 1 + 1)
    if(Random === 0){
      return  'Bad'
    }else if( Random > 0 ){
      return  'Good'
    }
  }
  
  
}

// Driver code untuk Vehicle.
// ====================================== RELEASE 0 ======================================
const vehicle = new Vehicle("Toyota", "Camry", 200000);
// console.log(vehicle);
/* 
Vehicle {
  brand: 'Toyota',
  model: 'Camry',
  price: 200000,
  age: 0,
  customers: [],
  totalRentDays: 0,
  totalRentCost: 0
}
*/

// console.log(vehicle.condition); // 100 (ingat ini private property)
// console.log(vehicle.age) // 0

// ====================================== RELEASE 1 ======================================
// (uncomment the code below to test)
vehicle.increasingAge();
console.log(vehicle);
console.log(vehicle.rent());
/*
Vehicle {
  brand: 'Toyota',
  model: 'Camry',
  price: 200000,
  age: 1,
  customers: [],
  totalRentDays: 0,
  totalRentCost: 0
}
*/


// ====================================== RELEASE 2 ======================================
// (uncomment the code below to test)
// let zainuddin = new Customer();
// let hayati = new Customer();

// console.log(zainuddin);
/*
Customer { review: 'good' }
*/
// console.log(hayati);
/*
Customer { review: 'bad' }
*/

// ====================================== RELEASE 3 ======================================
// (uncomment the code below to test)
// vehicle.rent();
// console.log(vehicle);
/*
Vehicle {
  brand: 'Toyota',
  model: 'Camry',
  price: 200000,
  age: 0,
  customers: [
    Customer { review: 'bad' },
    Customer { review: 'good' },
    Customer { review: 'good' },
    ...
  ],
  totalRentDays: 0,
  totalRentCost: 0
}
*/

/**
 * QUESTION :
 * What type of relationship is held by the classes Vehicle and Customer?
 * [type your answer here]
 */

// ====================================== RELEASE 4 ======================================
// (uncomment the code below to test)

// checking before 'rent' & 'calculate' method is invoked (sebelum method rent dan calculate dipanggil)
// console.log(vehicle.report); // total rent days: 0, total rent cost: 0, reviews: 0(0 good, 0 bad)
// console.log(vehicle.customers); // []

// The 'rent' method is called based on random results. (method rent dipanggil sesuai hasil random)
// vehicle.rent();

// 'calculate' is called to count the report
// vehicle.calculate();
// console.log(vehicle.report); // total rent days: 13, total rent cost: 2600000, reviews: 13(10 good, 3 bad)

// console.log(vehicle.customers);
/*
[
    Customer { review: 'good' },
    Customer { review: 'good' },
    Customer { review: 'bad' },
    ...
]
*/

// vehicle.resetReport(); 
// console.log(vehicle.report); // total rent days: 0, total rent cost: 0, reviews: 0(0 good, 0 bad)
// console.log(vehicle.customers); // []

// ====================================== RELEASE 5 ======================================
// (uncomment the code below to test) 

// const vehicle = new Vehicle("Toyota", "Camry", 200000);

// console.log('Vehicle rental is open! :smile:');
// do {
//     vehicle.increasingAge();
//     vehicle.rent();
//     vehicle.calculate();
//     console.log(`[Age ${vehicle.age} Report] Condition = ${vehicle.condition}% | ${vehicle.report}`);
//     vehicle.resetReport();
// } while (vehicle.condition > 0);

// console.log('The vehicle has met its end. :sad:');
