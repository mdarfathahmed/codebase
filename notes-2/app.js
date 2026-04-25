// Invalid identifiers
// let user name = "Alice"

//console all the variables to see the results do this 
let user_name = "Alice"
console.log(user_name);
// let 123age = 25
let age_123 = 25
console.log(age_123);
// let total-cost = 100
let total_cost = 100
console.log(total_cost);
// let let = 10
// let if = 20
// let function = 30

// Valid alternatives
let userName = "Alice"
console.log(userName);
let age123 = 25
console.log();
let totalCost = 100
let letVariable = 10
let ifCondition = 20
let functionName = 30
console.log(totalCost, letVariable, ifCondition, functionName);
// Case sensitivitylet letVariable: number

let userAge = 25

let userage = 30
let UserAge = 35
console.log(userAge, userage, UserAge);
// Boolean examples
let isLoggedIn = true
let isAdmin = false
let age = 20
let isAdult = age >= 18
console.log(isLoggedIn, isAdmin, isAdult);
// Dynamic typing
let value = 10
value = "ten"
value = true

// String declarations
let str1 = "Hello"
let str2 = 'World'
let str3 = `${str1}-${str2}`

// String length
let city = "London"
let cityLength = city.length
console.log(cityLength);

// String indexing
let firstChar = city[0]
let lastChar = city[city.length - 1]
console.log(lastChar);
// String immutability
let word = "Hello"
let newWord = "J" + word.slice(1)
console.log(newWord);
// String concatenation
let firstName = "Alice"
let lastName = "Smith"
let fullName = firstName + " " + lastName

// Concatenation with numbers
let score = 100
let scoreMessage = "Score: " + score

// Template literals
let ageValue = 25
let message = `My age is ${ageValue}`
console.log(message);
// Undefined examples
let x
let result
function test() {
    return
}
result = test()

// Null examples
let loggedInUser = null

// Null vs undefined comparison
let a//-->we get undefined when the value is not assigned to a declared variable
console.log(a);
let b = null
console.log(b);
let check1 = a == null
let check2 = b === null

// console output
console.log("Hello")
console.log("Sum:", 10 + 20)

// Comparison operators
let greater = 10 > 5
let less = 5 < 10
let equalLoose = 5 == "5"
let equalStrict = 5 === "5"
let notEqualStrict = 5 !== "5"

// Age check
let userAgeValue = 17
let canVote = userAgeValue >= 18

// Password length check
let password = "abc123"
let isStrongPassword = password.length >= 8

// String comparison
let compare1 = "apple" < "banana"
let compare2 = "Zoo" < "apple"

// Case-insensitive comparison
let s1 = "Apple"
let s2 = "apple"
let sameIgnoreCase = s1.toLowerCase() === s2.toLowerCase()

// Number string comparison
let numCompare1 = "10" < "2"
let numCompare2 = Number("10") < Number("2")

// Character type check
let char = "A"
let isUppercase = char >= "A" && char <= "Z"
let isLowercase = char >= "a" && char <= "z"
let isDigit = char >= "0" && char <= "9"

// Initials extraction
let fName = "John"
let lName = "Doe"
let initials = fName[0] + lName[0]

// Truthy and falsy
let truthyCheck1 = Boolean("hello")
console.log(truthyCheck1);
let truthyCheck2 = Boolean(1)
console.log(truthyCheck2);
let falsyCheck1 = Boolean(0)
console.log(falsyCheck1);
let falsyCheck2 = Boolean("")
console.log(falsyCheck2);

// If-else examples
if (password.length >= 8) {
    console.log("Strong password");
}
score = 75;
if (score >= 90) {
    console.log("Grade: A+");
} else if (score >= 75) {
    console.log("Grade: A");
}
else if (score >= 60) {
    console.log("Grade: B");
} else if (score >= 33) {
    console.log("Grade: C");
}
let speed = 85;
if (speed > 100) {
    console.log("Severe speeding - Heavy fine");
}
else if (speed > 80) {
    console.log("Speeding - Warning");
} else if (speed > 60) {
    console.log("Normal speed");
}

// logcal operators


age = 20;
let hasID = true;

if (age >= 18 && hasID) {
    console.log("Allowed");
}

// operator precendence
result = true || false && false;
console.log(result);

// type conversion
console.log("5" + 5);
console.log("5" - 2);
console.log(Number("123"));
console.log(String(100));
console.log(Boolean(0));

//  NaN (Not a Number)
value = Number("abc");
console.log(value);
console.log(isNaN(value));










