// JavaScript Day 7: Functions & Scopes - Assignment
// Section 1: Introduction to Functions
// Q1. Create a function called printPattern that prints the following pattern:

function printPattern() {
    for (i = 1; i <= 4; i++) {
        let row = ""
        for (j = 1; j <= i; j++) {
            row += "* "
        }
        console.log(row);
    }
}
printPattern()

function studentInfo() {
    const student = {
        Name: "John Doe",
        Age: 20,
        Course: "JavaScript"
    }
    console.log(student);
}
studentInfo()

// Section 2: Functions with Arguments
// Q1.Create a function called multiplyThree that accepts three numbers as arguments and prints their product.

function multiplyThree(a, b, c) {
    return a * b * c
}
console.log(multiplyThree(2, 3, 4));

// Q2. Create a function called isEligibleToVote that accepts a person's name and age, then prints whether they are
// eligible to vote (age 18 or above)

function isEligibleToVote(name, age) {
    if (age < 18) {
        console.log(`${name} is eligible for voting`);
    }
    else {
        console.log(`${name} is not eligible for voting`);
    }
}
isEligibleToVote("Alice", 20)
isEligibleToVote("Bob", 20)


// Q1.Create a function called findLargest that accepts two numbers and returns the larger one.Then store the
// result in a variable and print it.

function findLargest(num1, num2) {
    if (num1 > num2) {
        return num1
    }
    else {
        return num2
    }
}

let max = findLargest(23, 18)
console.log(max);

// Q2. Create a function called calculateDiscount that accepts an original price and discount percentage, then
// returns the final price after discount.

function calculateDiscount(price, discountPercentage) {
    return price - price * (discountPercentage / 100);
}
let salePrice = calculateDiscount(500, 10)
console.log(salePrice);

// Section 4: Understanding Scope
// Q1. Predict the output of the following code and explain why:

let x = 10;
function test() {
    let x = 20;
    console.log(x);
}
test();//20-->function scope
console.log(x)//10-->global scope
//two x values are different

// Q2. Fix the error in the following code:

function calculate() {
    let result = 100;//this variable is function scope can be accessed within the function block
}
calculate();
// console.log(result); // This should print 100
//variable is not defined then we get reference error

// Section 5: Lexical Scope
// Q1. Create a function called outer that has a variable message = "Hello" . Inside outer , create another function
// called inner that prints the message variable. Call both functions appropriately.

function parent() {
    let a = 10;
    function child() {
        let b = 20;
        console.log(a + b);
    }

    child();//30
    // console.log(b);//variable is not defined then we get reference error
}
parent();
// Section 6: Function Expressions
// Q1. Convert the following function declaration into a function expression stored in a variable:

let division = function divide(a, b) {
    return a / b;
}

console.log(division(20, 4));


// Q2. Create a function expression called celsiusToFahrenheit that converts Celsius to Fahrenheit using the
// formula: (celsius * 9/5) + 32 . Then use it to convert 25°C to Fahrenheit.

function celsiusToFahrenheit(celsius) {
    return (celsius * 9 / 5) + 32 + "°C"
}
let temp = celsiusToFahrenheit(30)
console.log(temp);

// Section 7: Higher-Order Functions
// Q1. Create a higher-order function called executeOperation that accepts two numbers and a function, then
// returns the result of calling that function with the two numbers.

function executeOperation(a, b, mathFunc) {
    return mathFunc(a, b)
}

const add = (a, b) => { return a + b }
const multiply = (a, b) => { return a * b }

console.log(executeOperation(2, 4, multiply));
console.log(executeOperation(2, 4, add));

// Q2.Create a higher - order function called repeat that accepts a function and a number n, then calls that function
//     n times.

function repeat(func, n) {
    for (i = 1; i <= n; i++) {
        func(n)
    }
}
const sayHello = () => {
    console.log("Hello");
}
repeat(sayHello, 4)

// Section 8: Methods
// Q1. Create an object called student with the following properties and methods:
// Property: name (string)
// Property: marks (array of numbers)
// Method: getAverage() that returns the average of marks

const student = {
    name: "Alice",
    marks: [85, 90, 78, 92],
    getAverage() {
        let sum = 0;
        for (let i = 0; i < this.marks.length; i++) {
            sum += (this.marks[i])
        }
        return sum / this.marks.length
    }
}
console.log(`${student.name}'s average marks is ${student.getAverage()}`);

// Q2. Create an object called rectangle with the following:
// Property: length
// Property: width
// Method: getArea() that returns length × width
// Method: getPerimeter() that returns 2 × (length + width)

const rectangle = {
    length: 10,
    width: 5,
    getArea() {
        return this.length * this.width;
    },
    getPerimeter() {
        return 2 * (this.length + this.width)
    }
}
console.log(rectangle.getArea());
console.log(rectangle.getPerimeter());
