let driverAge = 20;
if (driverAge >= 18) {
    console.log("Eligible for a license.");
}

let temperature = 35;
if (temperature > 30) {
    console.log("It's hot outside!");
}

let password = "secure123";
if (password.length >= 8) {
    console.log("Strong password");
}

let score = 75;
if (score >= 90) {
    console.log("Grade: A+");
} else if (score >= 75) {
    console.log("Grade: A");
} else if (score >= 60) {
    console.log("Grade: B");
} else if (score >= 33) {
    console.log("Grade: C");
}

let speed = 85;
if (speed > 100) {
    console.log("Severe speeding - Heavy fine");
} else if (speed > 80) {
    console.log("Speeding - Warning");
} else if (speed > 60) {
    console.log("Normal speed");
}

let age = 35;
if (age >= 60) {
    console.log("Senior citizen");
} else if (age >= 18) {
    console.log("Adult");
} else if (age >= 13) {
    console.log("Teenager");
}

let num = 50;
if (num > 10) {
    console.log("Greater than 10");
} else if (num > 30) {
    console.log("Greater than 30");
} else if (num > 40) {
    console.log("Greater than 40");
}

age = 16;
if (age >= 18) {
    console.log("You can vote");
} else {
    console.log("You cannot vote yet");
}

let number = 7;
if (number % 2 === 0) {
    console.log("Even number");
} else {
    console.log("Odd number");
}

temperature = 15;
if (temperature > 30) {
    console.log("Hot");
} else if (temperature > 20) {
    console.log("Warm");
} else if (temperature > 10) {
    console.log("Cool");
} else {
    console.log("Cold");
}

let username = "admin";
password = "1234";
if (username === "admin" && password === "1234") {
    console.log("Login successful!");
} else {
    console.log("Invalid credentials");
}

let marks = 85;
if (marks >= 33) {
    if (marks >= 80) {
        console.log("Outstanding");
    } else {
        console.log("Pass");
    }
} else {
    console.log("Better luck next time!");
}

age = 25;
let isStudent = true;
if (age < 18) {
    console.log("Child ticket: $5");
} else {
    if (isStudent) {
        console.log("Student ticket: $8");
    } else {
        console.log("Adult ticket: $12");
    }
}

num = 15;
if (num > 0) {
    if (num % 2 === 0) {
        console.log("Positive even number");
    } else {
        console.log("Positive odd number");
    }
} else if (num < 0) {
    console.log("Negative number");
} else {
    console.log("Zero");
}

age = 25;
let hasLicense = true;
if (age >= 18 && hasLicense) {
    console.log("Can drive");
}

score = 85;
if (score >= 80 && score <= 100) {
    console.log("Grade A");
}

let isWeekend = true;
let isSunny = true;
if (isWeekend && isSunny) {
    console.log("Let's go to the beach!");
}

age = 65;
if (age < 5 || age > 60) {
    console.log("Free admission");
}

let isHoliday = false;
let isBirthday = true;
if (isHoliday || isBirthday) {
    console.log("Day off!");
}

let isLoggedIn = false;
if (!isLoggedIn) {
    console.log("Please log in");
}

username = "";
if (!username) {
    console.log("Username is required");
}

age = 25;
let isCitizen = true;
let hasVoted = false;
if (age >= 18 && isCitizen && !hasVoted) {
    console.log("Eligible to vote");
}

let signal = "yellow";
switch (signal) {
    case "red":
        console.log("Stop");
        break;
    case "yellow":
        console.log("Caution");
        break;
    case "green":
        console.log("Go");
        break;
    default:
        console.log("Invalid Signal");
}

let day = "Saturday";
switch (day) {
    case "Saturday":
    case "Sunday":
        console.log("Weekend!");
        break;
    default:
        console.log("Weekday");
}

let grade = "B";
switch (grade) {
    case "A":
        console.log("Excellent work!");
        break;
    case "B":
        console.log("Good job!");
        break;
    case "C":
        console.log("You passed");
        break;
    case "D":
        console.log("Needs improvement");
        break;
    case "F":
        console.log("Failed");
        break;
}

let numInput = Number(prompt("Enter a number:"));
if (numInput % 10 === 0) {
    console.log("Good");
} else {
    console.log("Bad");
}

let str = prompt("Enter a string:");
if ((str[0] === "A" || str[0] === "a") && str.length > 5) {
    console.log("Golden string!");
} else {
    console.log("Not a golden string");
}

let num1 = Number(prompt("Enter first number:"));
let num2 = Number(prompt("Enter second number:"));
let num3 = Number(prompt("Enter third number:"));
let largest;
if (num1 >= num2 && num1 >= num3) {
    largest = num1;
} else if (num2 >= num1 && num2 >= num3) {
    largest = num2;
} else {
    largest = num3;
}
alert(`The largest number is: ${largest}`);

let year = Number(prompt("Enter a year:"));
if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    alert(`${year} is a leap year`);
} else {
    alert(`${year} is not a leap year`);
}
