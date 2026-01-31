// JavaScript Day 8: Modern JavaScript Features
// Example 1: Student Object

const student = {
    name: "Alex",
    eng: 95,
    math: 93,
    phy: 97,
    getAvg() {
        let avg = (this.eng + this.math + this.phy) / 3;
        console.log(`${this.name} got avg marks = ${avg}`);
    }
};
student.getAvg(); // Output: Alex got avg marks = 95

// Example 2: Bank Account
const account = {
    holder: "Sarah",
    balance: 5000,
    deposit(amount) {
        this.balance += amount;
        console.log(`${this.holder} deposited $${amount}. New balance: $${this.balance}`);
    }
};
account.deposit(500);

// Example 3: Shopping Cart
const cart = {
    items: ["Apple", "Banana"],
    total: 2,
    addItem(item) {
        this.items.push(item)
        this.total = this.items.length;
        console.log(`Add ${item},Total items:${this.total}`);
    }
}
cart.addItem("Mango")
cart.addItem("Orange")
console.log(cart.items);

// 2. Exception Handling: try & catch
// How try-catch Works
try {
    //code that is dangerous
} catch (error) {
    //code to handle the dangerous statement
}

// Example 1: Handling Missing Variables
try {
    console.log(department);
} catch (error) {
    console.log("Department is not defined.");
}
// Example 2: Handling Function Errors
function divide(a, b) {
    if (b === 0) {
        throw new Error("Division by zero is not allowed.");
    }
    return a / b;
}
try {
    console.log(divide(10, 0));
} catch (error) {
    console.log(error.message);
}

// Example 3: Handling JSON Parsing Errors
const jsonString = '{"name": "John", "age": 30}'; // Correct JSON
console.log(jsonString);
try {
    const user = JSON.parse(jsonString);
    console.log(user);
}
catch (error) {
    console.log("Invalid JSON string.");
}

// Example 3: User Input Validation

function validateAge(age) {
    try {
        if (age < 0) {
            throw "Age cannot be negative"
        }
        else if (age > 150) {
            throw "Age seem unrealistic!"
        }
        console.log(`age is:${age}`);
    } catch (error) {
        console.log("Validation error:", error);
    }
}
validateAge(-9)
validateAge(200)

// 3. Arrow Functions
const sum = function (a, b) {
    return a + b;
};
const sumOfNum = (a, b) => {
    return a + b
}
const sumOfNum1 = (a, b) => a + b

// Example 1: Basic Arrow Function

const greet = (name) => {
    return `Hello ${name}`
}
console.log(greet("MD"));

const square = n => n * n
console.log(square(6));

// Example 3: Single Parameter (No Parentheses Needed)
const double = num => num * 2;
console.log(double(7));
// Example 4: Multiple Statements
const calculateTotal = (price, tax) => {
    let total = price + (price * tax);
    return total;
};


// Example 5: Array Methods with Arrow Functions
let numbers = [1, 2, 3, 4, 5];
let doubleMap = numbers.map((num) => {
    return num * 2
})
console.log(doubleMap);

// 4. Timing Events: setTimeout & setInterval
// setTimeout - Execute Code Once after specified delay
// Example 1: Simple Delay

console.log("Starting..");
setTimeout(() => {
    console.log("This appears after specified delay");
}, 3000);
console.log("Continuing...");

// Example 2: Delayed Greeting
function greetUser(name) {
    setTimeout(() => {
        console.log(`Welcome back ${name}`);
    }, 2000);
}
greetUser("Alice")

// setInterval - Execute Code Repeatedly
let count = 0;
let id = setInterval(() => {
    count++
    console.log(`Count:${count}`);
    if (count === 5) {
        clearInterval(id)
        console.log("Counter stopped");
    }
}, 2000);

// Example 4: Clock Display

// let seconds = 0
// setInterval(() => {
//     seconds++
//     console.log(`Elapsed time:${seconds} seconds`);
//     // if(seconds===10)
//     // {
//     //     clearInterval()
//     // }
// }, 1000);

// Example 5: Stopping an Interval
let intervalId = setInterval(() => {
    console.log("repeat message");
}, 2000);

setTimeout(() => {
    clearInterval(intervalId)
    console.log("stopped!!!");
}, 2000)
// Example 1: The Problem with Regular Functions

const student1 = {
    name: "Alex",
    marks: 95,

    getName: function () {
        return this.name; // Works! 'this' = student
    },

    getMarks: () => {
        return this.marks; // Doesn't work! 'this' = global scope
    }
};
console.log(student1.getName()); // "Alex"
console.log(student1.getMarks()); // undefined

// Example 2: Arrow Functions in Callbacks

// const user = {
//     name: "Sarah",
//     greet: function () {
//         // Regular function loses 'this' in setTimeout
//         setTimeout(function () {
//             console.log(`Hello ${this.name}`); // undefined!
//         }, 1000);
//     }
// };
// Example 3: Solution with Arrow Function

const user = {
    name: "Sarah",
    greet: function () {
        // Regular function loses 'this' in setTimeout
        setTimeout(() => {
            console.log(`Hello ${this.name}`);
        }, 1000);
    }
};
user.greet()

// Example 4: Practical Use Case

const Counter = {
    count: 0,
    start: function () {
        setInterval(() => {
            this.count++
            console.log(this.count);
        }, 1000);
    }
}

// Example 5: When NOT to Use Arrow Functions

const calculator = {
    value: 0,

    // DON'T use arrow function for object methods
    add: (num) => {
        this.value += num; // Won't work!
    },

    // DO use regular function for object methods
    subtract: function (num) {
        this.value -= num;
    }
};
