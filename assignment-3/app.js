// Problem 1: Number Sign
// Write a program to check if a number is positive, negative, or zero.
let num = -5;
if (num > 0) {
    console.log(`${num} is positive number`);
} else if (num < 0) {
    console.log(`${num} is negative number`);
}
else {
    console.log(`${num} is neutral number`);
}

// Problem 2: Eligible for License
// Check if a person is eligible for a driver's license (age should be 18 or above).

let age = 17;
if (age >= 18) {
    console.log("Eligible for license");
}
else {
    console.log("Not eligible for license");
}

// Problem 3: Grade Calculator
// Assign grades based on marks:
// 90 and above: A
// 80-89: B
// 70-79: C
// 60-69: D
// Below 60: F

let marks = 85;
if (marks > 90) {
    console.log("Grade: A");
}
else if (marks > 80 && marks < 89) {
    console.log("Grade: B");
}
else if (marks > 70 && marks < 79) {
    console.log("Grade: C");
}
else if (marks > 60 && marks < 69) {
    console.log("Grade: D");
}
else {
    console.log("Grade: F");
}

// Problem 4: Login System
// Check if username is "admin" AND password is "12345". If both are correct, print "Login successful",
// otherwise "Login failed".
let username = "admin";
let password = "12345";
if (username === "admin" && password === "12345") {
    console.log("Login succesful");
}

// Problem 5: Weekend Check
// Check if day is "Saturday" OR "Sunday". If yes, print "Weekend", otherwise "Weekday".
let day = "Monday";
if (day === "Saturday" || day === "Sunday") {
    console.log("Weekend");
}

// Problem 6: Ticket Pricing
// A movie ticket costs:

// $5 if age < 12
// $8 if age >= 12 AND age < 60
// $6 if age >= 60
age = 25;
if (age < 12) {
    console.log("Ticket Price: $5");
}
else if (age >= 12 && age < 60) {
    console.log("Ticket Price: $8");
}
else {
    console.log("Ticket Price: $6");
}

// Problem 7: Free Shipping
// Give free shipping if order total is greater than $50 OR customer is a premium member.

let orderTotal = 40;
let isPremium = true;

if (orderTotal > 50 || isPremium) {
    console.log("Free Shipping");
}

// Problem 8: Pass or Fail with Distinction
// Check exam results:
// If marks >= 33: Check if marks >= 80, print "Pass with distinction", else print "Pass"
// If marks < 33: Print "Fail"

marks = 75
if (marks >= 33) {
    if (marks >= 80) {
        console.log("Pass with distinction");
    } else {
        console.log("Pass");
    }
} else {
    console.log("Fail");
}


// Problem 9: Temperature and Rain
// Check weather conditions:
// If temperature > 30: Print "Hot day"
// If temperature is 20-30:
// If it's raining: Print "Pleasant but rainy"
// If not raining: Print "Perfect weather"
// If temperature < 20: Print "Cold day"

let temperature = 25;
let isRaining = false;

if (temperature > 30) {
    console.log("Hot day");
} else if (temperature > 20 && temperature < 30) {
    if (isRaining) {
        console.log("Pleasant but rainy");
    }
    else {
        console.log("Perfect weather");
    }
}
else if (temperature < 20) {
    console.log("Cold day");
}

// Problem 10: Day of Week
// Write a switch statement that takes a number (1-7) and prints the corresponding day of the week.
// 1 = Monday
// 2 = Tuesday
// ...
// 7 = Sunday
let dayNum = 3;
switch (dayNum) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid day number");
        break;
}


// Problem 11: Traffic Light
// Write a switch statement for traffic signals:
// "red" → "Stop"
// "yellow" → "Slow down"
// "green" → "Go"
// default → "Invalid signal"

let signal = "yellow";
switch (signal) {
    case "red":
        console.log("Stop");
        break;
    case "yellow":
        console.log("Slow down");
        break;
    case "green":
        console.log("Go");
        break;
    default:
        console.log("Invalid signal");
        break;
}
// Problem 12: Month to Season
// Write a switch statement to determine season based on month number:
// 12, 1, 2 → "Winter"
// 3, 4, 5 → "Spring"
// 6, 7, 8 → "Summer"
// 9, 10, 11 → "Fall"
let month = 7;
switch (month) {
    case 12:
    case 1:
    case 2:
        console.log("Winter");
        break;
    case 3:
    case 4:
    case 5:
        console.log("Spring");
        break;
    case 6:
    case 7:
    case 8:
        console.log("Summer");
        break;
    case 9:
    case 10:
    case 11:
        console.log("Fall");
        break;
    default:
        console.log("Invalid month number");
        break;
}

// Problem 13: Username Check
// Check if a username exists (is truthy). If yes, print "Welcome [username]", else print "Please enter a username".

username = "";
if (username) {
    console.log(` Welcome ${username} `);
}
else {
    console.log("Please enter a username");
}
// Problem 14: Score Check
// Check if score is truthy. If yes, print the score, else print "No score yet".

let score = 0;
if (score) {
    console.log(`Score: ${score}`);
}
else {
    console.log("No score yet");
}

// Problem 15: Voting Eligibility
// Check if a person can vote:
// Age must be >= 18
// Must be a citizen
// Must not have already voted

age = 20;
let isCitizen = true;
let hasVoted = false;

if (age >= 18 && isCitizen && !hasVoted) {
    console.log("You can vote");
}

// Problem 16: Discount Calculator
// Calculate discount based on:
// If customer is premium: 20% discount
// Else if total > 100: 15% discount
// Else if total > 50: 10% discount
// Else: No discount
let total = 120;
isPremium = false;
if (isPremium) {
    console.log("20% discount");
    console.log(total - 0.20 * total);
}
else if (total > 100) {
    console.log("15% discount");
    console.log(total - 0.15 * total);
}
else if (total > 50) {
    console.log("10% discount");
    console.log(total - 0.10 * total);
}
else {
    console.log(" No discount");
}


// Problem 17: Number Checker
// Write a program that checks if a number is:
// Divisible by both 3 and 5 → "FizzBuzz"
// Divisible by 3 → "Fizz"
// Divisible by 5 → "Buzz"
// Otherwise → Print the number

num = 15;

if (num / 3 && num / 5) {
    console.log("FizzBuzz");
}
else if (num / 3) {
    console.log("Fizz");
}
else if (num / 5) {
    console.log("Buzz");
}
else {
    console.log(num);
}

// Problem 18: Age Input
// Use prompt() to get user's age and check if they can vote (age >= 18). Display the result using alert() .

age = Number(prompt("Enter the age:"))
if (age >= 18) {
    alert(`age is valid`)
}

// Problem 19: Simple Calculator
// Use prompt() to get two numbers and an operator (+, -, *, /). Use a switch statement to perform the operation
// and show the result using alert() .

let num1 = Number(prompt("Enter the first number"))
let num2 = Number(prompt("Enter the second number"))
let operator = prompt("Enter the operator (+, -, *, /):")

switch (operator) {
    case "+":
        alert(num1 + num2);
        break;
    case "-":
        alert(num1 - num2);
        break;
    case "*":
        alert(num1 * num2);
        break;
    case "/":
        alert(num1 / num2);
        break;
    default:
        alert("Invalid operator");
}


// Problem 20: Number Guessing
// Create a number guessing game:
// Set a secret number (e.g., 7)
// Ask user to guess using prompt()
// If guess is correct: "Congratulations!"
// If guess is too high: "Too high!"
// If guess is too low: "Too low!"
let randomNumber = Math.floor(Math.random() * 10) + 1;
let secretNumber = randomNumber;
let userGuess = Number(prompt("Guess the number:"));
if (userGuess === secretNumber) {
    alert("Congratulations!");
}
else if (userGuess > secretNumber) {
    alert("Too high!");
}
else {
    alert("Too low!");
}

// Problem 21: Golden String
// A string is "golden" if:
// It starts with 'A' or 'a'
// AND has a length greater than 5

let str = "Amazing";
if ((str.startsWith('A') || str.startsWith('a')) && str.length > 5) {
    console.log("The string is golden");
}

// Problem 22: Largest of Three
// Find the largest of three numbers using if-else statements.

num1 = 45;
num2 = 67;
let num3 = 52;

if (num1 >= num2 && num1 >= num3) {
    console.log(`${num1} is the largest number`);
}
else if (num2 >= num1 && num2 >= num3) {
    console.log(`${num2} is the largest number`);
}
else {
    console.log(`${num3} is the largest number`);
}


// Problem 23: Quarterly Months
// Use a switch statement to print the months in a quarter:
// Quarter 1 → "January, February, March"
// // Your code here
// javascript
// let str = "Amazing";
// // Your code here
// javascript
// let num1 = 45;
// let num2 = 67;
// let num3 = 52;
// // Your code here
// Quarter 2 → "April, May, June"
// Quarter 3 → "July, August, September"
// Quarter 4 → "October, November, December"

let quarter = 2;
switch (quarter) {
    case 1: console.log("January, February, March");
        break
    case 2: console.log("April, May, June");
        break;
    case 3: console.log("July, August, September");
        break;
    case 4: console.log("October, November, December");
        break
    default: console.log("Invalid quarter");
        break;
}
// Problem 24: Divisibility by 10
// Use prompt() to get a number from the user. Check if it's divisible by 10. Print "Good" if yes, "Bad" if no.

num = Number(prompt("Enter a number:"));
if (num % 10 === 0) {
    console.log("Good");
} else {
    console.log("Bad");
}
// Problem 25: Multiple of 7
// Write a program that checks if a number is:
// A multiple of 7 AND even → "Special number"
// A multiple of 7 BUT odd → "Lucky number"
// Not a multiple of 7 → "Regular number"

num = 14;
if (num % 7 === 0 && num % 2 === 0) {
    console.log("Special number");
}
else if (num % 7 === 0 && num % 2 === 1) {
    console.log("Lucky number");
}
else {
    console.log("Regular number");
}


// let string = prompt("Enter the string")
// let stringSplit = string.split("")
// console.log(stringSplit);
// const stringRev = stringSplit.reverse().join("")
// console.log(stringRev);

// if (string === stringRev) {
//     alert(`${string} is a pallindrome`)
// }
// else {
//     alert(`${string} is not a pallindrome`)
// }
