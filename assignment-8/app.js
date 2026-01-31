// JavaScript Day 8 - Assignment
// Part 1: The this Keyword
// Question 1: Create a Car Object
// Create an object called car with the following properties and methods:
// Properties: brand , model , price
// Method displayInfo() : Uses this to display a message like "Brand: Toyota, Model: Camry, Price:
// $25000"
// Method applyDiscount(percentage) : Uses this to reduce the price by the given percentage and display the
// new price

const car = {
    brand: "Tesla",
    model: "Cyber truck",
    price: 20000,
    displayInfo: function () {
        console.log(`Brand: ${this.brand},Model:${this.model},price:$${this.price}`);
    },
    applyDiscount: function (percentage) {
        this.price = this.price - (this.price * percentage / 100);
        console.log("newPrice is", this.price);
    }
}

car.displayInfo()
car.applyDiscount(20);

// Question 2: Student Grade Calculator
// Create an object called student with:
// Properties: name , subjects (array of subject objects with name and marks )
// Method calculateAverage() : Uses this to calculate and return the average marks across all subjects
// Method displayReport() : Uses this to display the student's name and average marks

let std = {
    name: "sdcv",
    email: "scf",
    age: 23
}

let obj = function object(name, age, email, password) {
    this.name = name;
    this.age = age;
    this.email = email;
    this.password = password;
}

let obj1 = new obj("sdcv", 23, "scf", "sdfg")
console.log(obj1);
console.log(obj.length);


// Question 2: Student Grade Calculator

const student = {
    name: "ALice",
    subjects: [
        { name: "Math", marks: 85 },
        { name: "Science", marks: 90 },
        { name: "English", marks: 88 }
    ],
    calculateAverage: function () {
        let total = 0;
        for (let i = 0; i < this.subjects.length; i++) {
            total += this.subjects[i].marks;
        }
        let average = total / this.subjects.length;
        console.log("average marks is", average);
    }
}
student.calculateAverage()

// // Part 2: Exception Handling (try-catch)
// Question 1: Safe Division Function
// Write a function called safeDivide(a, b) that:
// Uses try-catch to handle division errors
// Throws an error if b is 0 with the message "Cannot divide by zero!"
// Returns the result if division is successful
// Catches and displays any errors that occur
let safeDivide = function (a, b) {
    try {
        if (b === 0) {
            throw "Cannot divide by zero!";
        }
        else {
            console.log(a / b);
        }
    } catch (error) {
        console.log("Error is :", error);
    }
}
safeDivide(10, 2)

// // Question 2: Array Access Validator
// Question 2: Array Access Validator
// Write a function called getElement(arr, index) that:
// Uses try-catch to safely access array elements
// Throws an error if the index is negative with message "Index cannot be negative!"
// Throws an error if the index is greater than or equal to array length with message "Index out of bounds!"
// Returns the element if the index is valid
// Catches and displays appropriate error messages
let getElement = function (arr, index) {
    try {
        if (arr.length <= index) {
            throw "Index cannot be negative!"
        }
        else if (index >= arr.length) {
            throw "Index out of bounds!"
        }
        else {
            console.log(arr[index]);
        }

    } catch (error) {
        console.log("Error is :", error);
    }
}
getElement([1, 2, 3, 4], 2)


// Part 3: Arrow Functions
// Question 1: Temperature Converter
// Traditional functions - Convert these to arrow functions
// function celsiusToFahrenheit(celsius) {
//     return (celsius * 9 / 5) + 32;
// }
// let celsiusToFahrenheit = (celsius) => (celsius * 9 / 5) + 32
// console.log(celsiusToFahrenheit(34));
// function fahrenheitToCelsius(fahrenheit) {
//     return (fahrenheit - 32) * 5 / 9;
// }
let fahrenheitToCelsius = (fahrenheit) => (fahrenheit - 32) * 5 / 9
console.log(fahrenheitToCelsius(93.2));

let arrayOfCelsius = [0, 10, 20, 30, 40]
let tempToFahrenhiet = arrayOfCelsius.map((celsius) => {
    return (celsius * 9 / 5) + 32
})
console.log(tempToFahrenhiet);

// Question 2: Array Filter and Transform
let numbers = [12, 5, 8, 21, 16, 3, 18, 9];
let numLessThanTen = numbers.filter((num) => {
    if (num < 10) {
        return num
    }
}).map((num) => num ** 2);
console.log(numLessThanTen);

// Part 4: Timing Events (setTimeout & setInterval)
// Question 1: Countdown Timer
// Create a countdown timer that:
// Starts from 10 and counts down to 0
// Displays each number with a 1-second delay using setTimeout or setInterval
// Displays "Time's up!" when it reaches 0
// Stops automatically after reaching 0
let countdown = 10
// let interval = setInterval(() => {
//     countdown--
//     console.log(countdown);
//     if (countdown === 0) {
//         console.log("Time's Up!!!");
//         clearInterval(interval)
//     }
// }, 1000);

// // Question 2: Text Animation
// Create a function called animateText(text) that:
// Takes a string as input
// Displays the string one character at a time with a delay of 200ms between each character
// Uses setTimeout to achieve this effect;

let animateText = (text) => {
    let i = 0
    let interval = setInterval(() => {
        i++
        console.log(text.slice(0, i));
    }, 200);
    if (i >= text.length) {
        clearInterval(interval)
    }
}
// animateText("Hello")

// Part 5: this with Arrow Functions
// Question 1: Timer with Context
// Create an object called timer with:
// Property: seconds (starts at 0)
// Method start() : Uses setInterval with an arrow function to increment seconds every 1000ms and display
// the count
// Method stop() : Stops the interval (store the interval ID as a property)
// Method reset() : Sets seconds back to 0
// The arrow function inside setInterval should correctly access this.seconds .
let intervalId;
const timer = {
    seconds: 0,
    start: function () {
        intervalId = setInterval(() => {
            this.seconds++
            console.log(this.seconds);
        }, 1000);

    },
    stop: function () {
        clearInterval(intervalId)
    },
    reset: function () {
        this.seconds = 0
        console.log(this.seconds);
    }
}
timer.start()
timer.stop()
timer.reset()

// Question 2: Delayed Greeting System

// Question 2: Delayed Greeting System
// Create an object called person with:
// Properties: firstName , lastName
// Method greet() : Uses setTimeout with an arrow function to display a greeting message after 2 seconds
// The greeting should use this.firstName and this.lastName

let person = {
    firstName: "John",
    lastName: "Doe",
    greet: function () {
        setTimeout(() => {
            console.log(`Hi ${this.firstName} ${this.lastName}`);
        }, 2000);
    }
}
person.greet()