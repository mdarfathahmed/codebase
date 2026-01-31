let userName = "Alice"
let firstPrize = 1000
let total_cost = 250
let userAge = 25

let emailAddress = "arfath@gmail.com"
let isLoggedIn = true
const maxAttempts = 3
let studentFinalGrade = 85
let productPrize = 99.99;
let isItRaining = false
let isUserAdult = true
let isPasswordMatch = false
let x = 10
console.log(typeof x);//number
x = "Hello"
console.log(typeof x);//string
x = true
console.log(typeof x);//boolean

let language = "JavaScript"
console.log(language[0]);//J
console.log(language[4]);//s
console.log(language[language.length - 1]);
console.log(language.length);

let meessage1 = ""
let meessage2 = "It's a sunny day"
let meessage3 = "Hello!"

let firstName = "John"
let lastName = "Doe"

let fullName = firstName + " " + lastName
console.log(fullName);
let greeting = "Hello," + " " + firstName + " " + lastName
console.log(greeting);

let age = 25
let info = "John is " + age + " years old"
console.log(info);
let name1 = "Alice"
let score = 95
let message = "Student " + name1 + "scored" + score + "points."
message = `Student ${name1} scored ${score} Points.`
console.log(message);

let product = "Laptop";
let price = 999;
let quantity = 2;
let total = price * quantity;
let receipt = "Item: " + product + ", Quantity: " + quantity + ", Total: $" + total;

receipt = `Item: ${product},Quantity: ${quantity}, Total: $${total}`
console.log(receipt);

let cityName = "Paris";
let temperature = 25;
let weather = `The Temperature in ${cityName} is ${temperature}`
console.log(weather);

let hourOfDay = 14;
let userName1 = "Bob";
// "Good afternoon, Bob! It's 14:00."
let greetings = `Good afternoon, ${userName1}! It's ${hourOfDay}:00.`
console.log(greetings);
let winner = null;
console.log(winner);
console.log(7 != 7);
console.log(5 == "5");
console.log(true === 1);

let userInput = "10";
if (userInput === 10) {
    console.log("Input is 10");
}
console.log('a' > 'A');

console.log('b' < 'c');
console.log('apple' < 'banana')
console.log("10" < "2");

let str1 = "Hello";
let str2 = "HELLO"

let res = str1.toUpperCase() === str2
console.log(res);

let userNamee = "Sarah";
let hour = 9; // 9 AM

//  "Good morning, Sarah!"

let greet = `Good Morning,${userNamee}!`
console.log(greet);


let userAgee = 16;
let minimumAge = 18;
// Write a comparison to check if user is old enough
let isOldEnough = userAgee > minimumAge
console.log(isOldEnough); // Should print: false


let email = "alice@example.com";
// Get the first character
let firstChar = email[0]
console.log(firstChar);
// Check if it's a lowercase letter (between 'a' and 'z')
let isValid = email >= 'a' && email <= 'z'
console.log(isValid);


let productName = "Wireless Mouse";
let productPrice = 29.99;
let inStock = true;
// Create: "Product: Wireless Mouse | Price: $29.99 | In Stock: true"
let description = `Product: ${productName} | Price: $${productPrice} | In stock: ${inStock}`
console.log(description);

let firstName1 = "John";
let middleName1 = "Robert";
let lastName1 = "Smith";
// Create initials: "J.R.S."
let initials = `${firstName1[0]}.${middleName1[0]}.${lastName1[0]}`
console.log(initials)

// Code with errors:
let firstPlace = "Gold";
let user_name = "Alice";
let total_cost1 = 100;
if (age = 18) {
    console.log("You can vote");
}
let messages = "It's a beautiful day";

let userInput1 = "25";
if (userInput1 === 25) {
    console.log("Input is correct");
} else {
    console.log("Input is incorrect");
}

let password = "Pass123";
// Check the following:
// 1. Password length is at least 6 characters
let isLongEnough = password.length >= 6
// 2. First character is uppercase (between 'A' and 'Z')
let startsWithUppercase = ((password[0].toUpperCase()) && (password >= 'A' && password <= 'Z'))
// 3. Last character is a digit (between '0' and '9')
let endsWithNumber = ((password[password.length - 1] >= 0 && password[password.length - 1] <= 9))
console.log("Password is long enough:", isLongEnough);
console.log("Starts with uppercase:", startsWithUppercase);
console.log("Ends with number:", endsWithNumber);


