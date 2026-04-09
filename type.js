"use strict";
// Primitive Types (explicit)
let sname = "Moiz";
let sage = 18;
let isActive = true;
// Any type
let myData = "Hello";
myData = 123;
// Object
const bike = {
    bname: "Yamaha",
    bmodel: 2024,
    bactive: true,
    bnumber: 1234
};
console.log("Bike:", bike);
// Array with strong types
let numbers = [1, 2, 3, 4];
let names = ["Ali", "Ahmed", "Moiz"];
console.log(numbers);
console.log(names);
// Function with types
function add(a, b) {
    return a + b;
}
console.log("Sum:", add(5, 3));
//  function using interface
function showBike(b) {
    return `Bike Name: ${b.bname}, Model: ${b.bmodel}`;
}
console.log(showBike(bike));
