// Creating a variable and assigning a value
let age = 23;
let name = "Tony Stark";
let isStudent = true;
// You can also declare without assigning (value will be undefined)
let score;
console.log(score); // Output: undefined
// Later assign a value
score = 95;
console.log(score); // Output: 95

let x = 10;


let age1 = 23; // Integer
let price = 99.99; // Decimal (floating-point)
// let temperature = --15; // Negative number
let distance = 1.5e6; // Scientific notation (1,500,000)

// 2.string
let name1 = "Tony Stark"; // Double quotes
let greeting = 'Hello World'; // Single quotes
let message = `Welcome, ${name1}`; // Template literals (backticks)

// 3.boolean
let isStudents = true;
let isLoggedIn = false;
let hasPermission = true;

if (isStudents) {
    console.log("Student discount applied!");
}


let scores;
console.log(scores); // Output: undefined we get beacuse variable is dclared  but not assigned
console.log(typeof score); // Output: "undefined"
// console.log(randomVar);

// 5.null
let data = null
let user = null
user = { names: "Alice", id: 101 }

// 6.biginnt
let bigNumber = 9007199254740991n; // Note the 'n' at the end
let huge = 12345678901234567890n;

// 7.symbol

let id1 = Symbol("id")
let id2 = Symbol("id")
console.log(id1 === id2);


console.log(typeof 25);
console.log(typeof "hello");
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof null);
console.log(typeof 123n);

let sum = 5 + 3;
let result = 10 + 20 + 5;
console.log(sum);
console.log(result);

let difference = 10 - 3;
let results = 50 - 25;

console.log(difference);
console.log(result);

let product = 4 * 5;
let area = 10 * 20;
console.log(product);
console.log(area);

let quotient = 20 / 4  //-->5
let half = 10 / 2; //-->5
let decimal = 7 / 2; //-->3.5

let rem = 5 + 3 * 2//-->11
console.log(rem);
let complex = (5 + 3) * 2//-->16
console.log(complex);

let firstName = "Md"
let lastName = "Arfath"
let fullName = firstName + " " + lastName
console.log(fullName);

let result3 = 0 / 0
console.log(result3);


let result2 = Math.sqrt(-1);
console.log(result2);
console.log(typeof NaN);//-->number


//Operator Precedence
// Order of Precedence (Highest to Lowest)
// 1. Parentheses ()
// 2. Exponentiation **
// 3. Multiplication * , Division / , Modulo %
// 4. Addition + , Subtraction -

let result1 = 5 + 3 * 2;
console.log(result1);

let result4 = (5 + 3) * 2;
console.log(result4);


let result5 = 10 / 2 * 3;
console.log(result5); //-->15

let age2 = 20;
age2 += 5;
age2 = age2 + 20
console.log(age2);
console.log(age2); //-->25
age2 -= 3
console.log(age2);
age2 *= 4
console.log(age2);
age2 /= 3
console.log(age2);
age2 %= 4
console.log(age2);


let total = 100
// total /= 4
total = total / 4//-->
console.log(total);


let base = 2
// base**=3
base = base ** 3
console.log(base);//-->8

//post Increment Operator (variable++)
let count = 5;
let result7 = count++;
console.log(result7);

// pre-increment (++variable)
count = ++count
console.log(count);

let countdown = 10
for (let i = countdown; i >= 0; i--) {
    console.log(i);
}











