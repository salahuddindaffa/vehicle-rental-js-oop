"use strict"
class Vehicle {
  #condition ;
  constructor(brand,model,price, condition = 100, age = 0) {

    this.brand= brand;
    this.model = model;
    this.price = price;

    this.#condition = condition;
    this.age = age;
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
        this.age++

        let descrease = Math.floor(Math.random() * (30 - 1 + 1) + 1)
        this.#condition -= descrease
        // console.log(descreas);
        // console.log(this.condition);

         if(this.#condition <= 0 ){
        this.#condition = 0
      }
      }
     
  }
  

  rent() {
    
    if( this.condition <= 0){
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
          good++
        }else{
          bad++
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
    const Random =  Math.floor(Math.random() * 4)
    if(Random === 0){
      return  'Bad'
    }else if( Random > 0 ){
      return  'Good'
    }
  }
  
  
}

// Driver code
// const vehicle = new Vehicle("Toyota", "Camry", 200000); // vehicle instance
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

// export the Parent Class here
module.exports = {
  Vehicle,
  Customer
}