function sayHello() {
    console.log("Hello, World!");
}
sayHello()

// Example 1: Simple greeting function
function greeting() {
    console.log("Welcome to the javascript..");
}
greeting()

// Example 2: Display a message
function displayMessage() {
    console.log("Learning functions is fun!!");
}

// Example 3: Multiple actions in one function
function introduction() {
    console.log("My name is JavaScript");
    console.log("I was created in 1995");
    console.log("I run in browsers");
}
introduction()

// 2. Functions with Arguments also called parameters
function functionName(parameter1, parameter2) {
    // code that uses the parameters
}
functionName()

// Example 1: Personalized greeting
function greet(name) {
    console.log(`Hello ${name}`);
}
greet("Arfath")

// Example 2: Calculate sum of two numbers
function sumNum(a, b) {
    console.log(a + b);
}
sumNum(3, 20)

// Example 3: Calculate average of three numbers
function average(a, b, c) {
    let avg = (a + b + c) / 3
    console.log(`average of 3 numbers is : ${avg}`);
}
average(3, 5, 20)

// Example 4: Create personalized messages
function createMessage(name, age) {
    console.log(`Hey my name is ${name} and age is ${age}`);
}
createMessage("Md", 20)

// Example 5: Calculate rectangle area
function recArea(l, b) {
    console.log(`Area of a rectangle is ${l * b}`);
}
recArea(20, 15)

// 3. The return Keyword
// it sends a value back where it was called

// Example 1: Return sum of two numbers
function sum(a, b) {
    return a + b
}
console.log(sum(3, 5));

// Example 2: Return product of two numbers
function product(a, b) {
    return a + b
}
console.log(product(3, 9));

// Example 3: Code after return never runs
function test() {
    return 10
    console.log("aes");
}
console.log(test());

// Example 4: Using return value in calculations
function getPrice() {
    return 50
}
let price = getPrice()
let tax = price * 0.1
let total = price + tax
console.log(total);

// Example 5: Return string
function getMessage(name) {
    return `Hey my name is ${name}`
}
console.log(getMessage("Arfath"));

// Example 1: Basic function scope
function showScore() {
    let score = 100
    console.log(score);
}
showScore()
// console.log(score);-->we get reference error not defined

// Example 2: Each function has its own scope

// Global scope:
// The variables can be accessed any where within the code 
let num = 20;
console.log(num);


// Function Scope
function fun1() {
    let x = 10
    console.log(x);
}
function fun2() {
    let x = 102
    console.log(x);
}
fun1()
fun2()

// Block Scope
// Example 3: Block scope with if statement
if (true) {
    let temp = 20
    console.log(temp);
}
// console.log(temp);-->we get reference error not defined

// Example 4: Block scope with loops
for (let i = 0; i <= 10; i++) {
    console.log(i);
}

// Example 5: Block scope with curly braces
{
    let secretNumber = 123
    console.log(secretNumber);
}
// console.log(secretNumber);

// 5. Lexical Scope
// it forms a closure when a nested function is created and inner func has an access to outer function

// Example 1: Inner function accessing outer variable
function outer() {
    let x = 5;
    function inner() {
        console.log(x);
    }
    inner()
}
outer()
// Example 2: Multiple levels of nesting

function level1(params) {
    let a = 10
    function level2(params) {
        let b = 20
        function level3(params) {
            console.log(a);
            console.log(b);
        }
        level3()
    }
    level2()
}
level1()

// Example 3: Outer function cannot access inner variables
function outer() {
    function inner() {
        let secret = "Hidden";
    }

    inner();
    // console.log(secret); // Error: secret is not defined
}

// Example 4: Using outer parameters in inner function

function greet(name) {
    function createMessage() {
        return "name is " + name
    }
    console.log(createMessage());
}
greet("mdarfath");

// 6. Function Expressions
const multiply = function (a, b) {
    return a * b
}
console.log(multiply(6, 7));

// Example 2: Function expression with greeting
const sayHi = function (name) {
    console.log(`Hi my nma is ${name} `);
}
sayHi("Tom");

// Example 3: Arrow function (modern syntax)
const square = (num) => {
    return num * num
}
console.log(square(6));

// Example 4: Storing different functions

const add = function (a, b) {
    return a + b;
};
const subtract = function (a, b) {
    return a - b;
};
console.log(add(10, 5)); // Output: 15
console.log(subtract(10, 5)); // Output: 5

// 7. Higher-Order Functions
// Example 1: Function accepting another function

function calculate(fun, a, b) {
    return fun(a, b)
}
console.log(calculate(add, 5, 8));

// Example 2: Apply discount to price
const tenPercent = (price) => {
    return price * 0.9
}

function discount(price, discountFunc) {
    return discountFunc(price)
}
console.log(discount(40, tenPercent));

// Example 3: Execute different operations
// calculator

function calculator(a, b, operation) {
    return operation(a, b)
}
// add code 
const adds = (x, y) => x + y;
const sub = (x, y) => x - y;
const mult = (x, y) => x * y;
const div = (x, y) => x / y;

console.log(calculator(20, 5, adds)); // 25

// Example 3: Bank account object
// let amount = Number(prompt("Enter the amount you want to deposit"))

// 1.deposit
// 2.withdraw
// 3.balance

// const account = {
//     balance: 1000,
//     deposit: () => {
//         let amount = Number(prompt("Enter the amount you want to deposit"))
//         if (amount < 500) {
//             alert("Minimum deposit amount is 500")
//         } else {
//             account.balance += amount
//             alert(`After deposit Your new balance is : ${account.balance}`)
//         }
//     },
//     withdraw: () => {
//         let amount = Number(prompt("Enter the amount you want to withdraw"))
//         if (amount > account.balance) {
//             alert("Insufficient balance")
//         } else {
//             account.balance -= amount
//             alert(`After withdraw Your new balance is : ${account.balance}`)
//         }
//     }
// }

// let input

// do {
//     input = Number(prompt(`1. Deposit
// 2. Withdraw
// 3. Balance
// 4. Exit`))

//     if (input === 1) {
//         account.deposit()
//     } else if (input === 2) {
//         account.withdraw()
//     } else if (input === 3) {
//         alert(`Your balance is : ${account.balance}`)
//     }
// } while (input !== 4)
const formatter = {
    toUpp: (string) => {
        return string.toUpperCase()
    },
    toLow: (string) => {
        return string.toLowerCase()
    },
    trim: (string) => {
        return string.trim()
    }
}

console.log(formatter.toUpp("arfath"));
console.log(formatter.toLow(formatter.toUpp("arfath")));
console.log(formatter.trim("    arfath    "));


const counter = {
    count: 0,
    increment() {
        this.count++;
        console.log("Count: " + this.count);
    },
    decrement() {
        this.count--;
        console.log("Count: " + this.count);
    },
    reset() {
        this.count = 0;
        console.log("Counter reset");
    }
};

counter.increment()
counter.increment()
counter.increment()
counter.decrement()
counter.increment()
counter.decrement()
counter.reset()
console.log(num);