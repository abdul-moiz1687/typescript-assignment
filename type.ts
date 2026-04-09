// Primitive Types (explicit)
let sname: string = "Moiz";
let sage: number = 18;
let isActive: boolean = true;

// Any type
let myData: any = "Hello";
myData = 123;

// Type Alias
type Name = string;
type Model = number;
type Active = boolean;

// Interface
interface Bike {
    bname: Name;
    bmodel: Model;
    bactive: Active;
    bnumber: number;
}

// Object
const bike: Bike = {
    bname: "Yamaha",
    bmodel: 2024,
    bactive: true,
    bnumber: 1234
};

console.log("Bike:", bike);

// Array with strong types
let numbers: number[] = [1, 2, 3, 4];
let names: string[] = ["Ali", "Ahmed", "Moiz"];

console.log(numbers);
console.log(names);

// Function with types
function add(a: number, b: number): number {
    return a + b;
}

console.log("Sum:", add(5, 3));

//  function using interface
function showBike(b: Bike): string {
    return `Bike Name: ${b.bname}, Model: ${b.bmodel}`;
}

console.log(showBike(bike));