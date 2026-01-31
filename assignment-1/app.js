
// Problem 1
let firstName = "Arfath";
let age = 22;
let isStudent = true;
let favoriteColor = "Blue";
let siblings = 2;
// Problem 2
console.log(typeof firstName);
console.log(typeof age);
console.log(typeof isStudent);
console.log(typeof favoriteColor);
console.log(typeof siblings);


// Problem 3
let score;
console.log(score, typeof score);

let winner = null;
console.log(winner, typeof winner);


// undefined → variable declared but not assigned
// null →  assigned an empty value

// Problem 4
let first = "Md";
let last = "Arfath";
let fullName = first + " " + last;
console.log(fullName);

// Problem 5
// Prediction: "53", string

let a = "5";
let b = 3;
let result = a + b;
console.log(result);
console.log(typeof result);

// Problem 6
let num1 = 45;
let num2 = 12;

console.log("Sum:", num1 + num2);
console.log("Difference:", num1 - num2);
console.log("Product:", num1 * num2);
console.log("Quotient:", num1 / num2);
console.log("Remainder:", num1 % num2);

// Problem 7
let c = 25;
let f = (c * 9 / 5) + 32;
console.log("25°C is equal to " + f + "°F");

// problem 23
let a1 = 10;
let b1 = 20;

[a1, b1] = [b1, a1]
console.log(a1);
console.log(b1);

// Problem 8

let r = 7
let circumferenceOfCircle = 2 * Math.PI * r
let areaOfCircle = Math.PI * r ** 2
console.log(circumferenceOfCircle.toFixed(2));
console.log(areaOfCircle.toFixed(2));


// Problem 9: Shopping Bill Calculator (5 points)
let notbook = 45 * 3
let pen = 15 * 2
let backpack = 850

let subTotal = (45 * 3) + (15 * 2) + 850
let discount = subTotal * 0.10;
let finalDiscount = subTotal - discount
console.log(subTotal);
console.log(discount);
console.log(finalDiscount);

let number = 17
let res = number % 2 === 0 ? "even" : "odd"
console.log(res);

let result1 = (10) + 5 * 2;
console.log(result1);

let result2 = (10 + 5) * 2;
console.log(result2);

let result3 = 20 / 4 + 3 * 2;
console.log(result3);
// (5) + 6=11;

let result4 = 2 ** 3 + (5);
console.log(result4);

let result5 = (8 + 2) / 5 * 3; //10/5-->2*3=6
console.log(result5);

let expre = (10 + 20) * 5 / 3;
console.log(expre);


let fomrula = (((15 + 5) * 3) - 10) / 4
console.log(fomrula);

let bankBalance = 5000
bankBalance += 15000
console.log(bankBalance);

let rent = bankBalance -= 8000
console.log(rent);
console.log(bankBalance);
let bonus = bankBalance += 5000
console.log(bankBalance);
let shopping = bankBalance -= 3000
console.log(bankBalance);

let amount = 10000;
amount *= 1.10; console.log(amount);
amount *= 1.10; console.log(amount);
amount *= 1.10; console.log(amount);

let x = 10;
let y = x++;
console.log("x:", x, "y:", y);


let a2 = 10;
let b2 = ++a2;
console.log("a2:", a2, "b2:", b2);

let countdown = 10;

for (let i = countdown; i >= 1; i--) {
    console.log(i);
}

let num = 5;
let newNum = num++; // What are num and newNum now?
newNum = ++num; // What are num and newNum now?

console.log(`num:${num} and newNum:${newNum}`);


let date = new Date()
let year = date.getFullYear()
console.log(year);

let birthYear = 2000
let myAge = year - birthYear
console.log(myAge);

const input = document.getElementById("my-date");
const h1 = document.getElementById("show-age");

function calculateAge() {
    if (input.value === "") {
        h1.innerHTML = "--";
        return;
    }

    const birthDate = new Date(input.value);
    const today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    h1.innerHTML = `${years} Y  ${months} M  ${days} D`;
}









