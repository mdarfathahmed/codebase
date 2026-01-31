// // 1. Array slice() Method

// // Example 1: Basic slicing
// let numbers = [1, 2, 3, 4, 5];
// let sliced = numbers.slice(1, 4);
// console.log(sliced);
// console.log(numbers);

// // Example 2: Slicing from index to end
// let fruits = ["apple", "banana", "mango", "orange", "grape"];
// let lastThree = fruits.slice(2);
// console.log(lastThree);

// // Example 3: Getting first few elements
// let colors = ["red", "green", "blue", "yellow", "purple"];
// let firstTwo = colors.slice(0, 2);
// console.log(firstTwo);

// // Example 4: Using negative indices
// let letters = ["a", "b", "c", "d", "e"];
// console.log(letters.slice(-2));
// console.log(letters.slice(1, -1));

// // Example 5: Creating a copy of entire array
// let original = [10, 20, 30];
// let copy = original.slice();
// copy[0] = 99;
// console.log(original);
// console.log(copy);


// // 2. Array splice() Method

// // Example 1: Removing and capturing deleted elements
// let colors2 = ["red", "green", "blue", "yellow", "purple"];
// let removed = colors2.splice(1, 2);
// console.log(removed);
// console.log(colors2);

// // Example 2: Replacing multiple elements
// let numbers2 = [1, 2, 3, 4, 5];
// numbers2.splice(1, 3, 10, 20, 30);
// console.log(numbers2);

// // Example 3: Inserting multiple elements without deletion
// let arr = [1, 5];
// arr.splice(1, 0, 2, 3, 4);
// console.log(arr);

// // Example 4: Removing from end using negative index
// let items = ["a", "b", "c", "d", "e"];
// items.splice(-2, 2);
// console.log(items);

// // Example 5: Replacing single element
// let fruits2 = ["apple", "banana", "mango"];
// fruits2.splice(1, 1, "orange");
// console.log(fruits2);


// // 3. Array sort() Method

// // Example 1: Sorting strings alphabetically
// let fruits3 = ["banana", "apple", "mango", "cherry"];
// fruits3.sort();
// console.log(fruits3);

// // Example 2: Sorting numbers incorrectly
// let numbers3 = [10, 5, 40, 25, 1000];
// numbers3.sort();
// console.log(numbers3);

// // Example 3: Sorting numbers correctly
// let scores = [85, 92, 78, 95, 88];
// scores.sort((a, b) => a - b);
// console.log(scores);

// // Example 4: Sorting in descending order
// let values = [3, 1, 4, 1, 5, 9, 2, 6];
// values.sort((a, b) => b - a);
// console.log(values);

// // Example 5: Case-insensitive string sorting
// let names = ["charlie", "Alice", "bob", "David"];
// names.sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
// console.log(names);


// // 4. Array join() Method

// // Example 1: Basic join with default separator
// let colors3 = ["red", "green", "blue"];
// let result = colors3.join();
// console.log(result);

// // Example 2: Join with space separator
// let words = ["Hello", "World", "JavaScript"];
// let sentence = words.join(" ");
// console.log(sentence);

// // Example 3: Join with hyphen
// let date = ["2024", "12", "25"];
// let formatted = date.join("-");
// console.log(formatted);

// // Example 4: Join with empty string
// let letters2 = ["J", "a", "v", "a"];
// let word = letters2.join("");
// console.log(word);

// // Example 5: Join with custom separator
// let items2 = ["apple", "banana", "mango"];
// let list = items2.join(" | ");
// console.log(list);


// // 5. Array toString() Method

// // Example 1: Basic toString
// let numbers4 = [1, 2, 3, 4, 5];
// let str = numbers4.toString();
// console.log(str);

// // Example 2: toString with nested arrays
// let nested = [[1, 2], [3, 4]];
// console.log(nested.toString());

// // Example 3: toString vs join
// let fruits4 = ["apple", "banana", "mango"];
// console.log(fruits4.toString());
// console.log(fruits4.join());

// // Example 4: toString with mixed types
// let mixed = [1, "hello", true, 3.14];
// console.log(mixed.toString());

// // Example 5: Using toString for display
// let colors4 = ["red", "green", "blue"];
// console.log("Colors: " + colors4.toString());


// // 6. Array.isArray() Method

// // Example 1: Basic array check
// let arr1 = [1, 2, 3];
// console.log(Array.isArray(arr1));

// // Example 2: Checking non-arrays
// console.log(Array.isArray("hello"));
// console.log(Array.isArray(123));
// console.log(Array.isArray(true));

// // Example 3: typeof vs Array.isArray
// let numbers5 = [1, 2, 3];
// console.log(typeof numbers5);
// console.log(Array.isArray(numbers5));

// // Example 4: Checking empty array
// let empty = [];
// console.log(Array.isArray(empty));

// // Example 5: Using in conditional
// let data = [10, 20, 30];
// if (Array.isArray(data)) {
//     console.log(data.length);
// }


// // 7. Multi - dimensional Arrays

// // Example 1: 2D array access
// let grid = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ];
// console.log(grid[0][0]);
// console.log(grid[1][2]);
// console.log(grid[2][1]);

// // Example 2: Student records
// let students = [
//     ["Alice", 20, [85, 90, 92]],
//     ["Bob", 21, [78, 85, 88]],
//     ["Charlie", 19, [92, 88, 95]]
// ];
// console.log(students[0][0]);
// console.log(students[1][2][0]);

// // Example 3: Modifying nested arrays
// let matrix = [
//     [1, 2],
//     [3, 4]
// ];
// matrix[0][1] = 20;
// matrix[1][0] = 30;
// console.log(matrix);

// // Example 4: Iterating 2D array
// let nums2 = [
//     [1, 2, 3],
//     [4, 5, 6]
// ];
// console.log(nums2[0]);
// console.log(nums2[1]);


// // 8. Array Length and Empty Elements

// // Example 1: Length property
// let arrLen = [10, 20, 30, 40];
// console.log(arrLen.length);

// // Example 2: Changing length manually
// let nums3 = [1, 2, 3, 4, 5];
// nums3.length = 3;
// console.log(nums3);

// // Example 3: Increasing length
// let items3 = [1, 2];
// items3.length = 5;
// console.log(items3);

// // Example 4: Adding element beyond length
// let colors5 = ["red", "green"];
// colors5[5] = "blue";
// console.log(colors5);
// console.log(colors5.length);

// // Example 5: Clearing an array
// let data2 = [1, 2, 3, 4, 5];
// data2.length = 0;
// console.log(data2);


// // Introduction to Loops

// console.log("Hello");
// console.log("Hello");
// console.log("Hello");
// // ... 97 more times!
// // wa cant print without loops
// for (i = 0; i < 100; i++) {
//     console.log("Hello!");
// }

// // Example 1: Print Numbers 1 to 5

// for (i = 1; i <= 5; i++) {
//     console.log(i);
// }

// // Example 2: Print Odd Numbers from 1 to 15

// for (i = 1; i <= 15; i += 2) {
//     // if (i % 2 == 1) {
//     //     console.log(i);
//     // }
//     console.log(i);
// }

// // Example 3: Print Even Numbers from 2 to 10

// for (i = 2; i <= 10; i++) {
//     if (i % 2 == 0) {
//         console.log(i);
//     }
// }

// // Example 4: Multiplication Table of 5

// for (i = 1; i <= 10; i++) {
//     console.log(`5x${i}=${5 * i}`);
// }
// // Example 5: Countdown from 10 to 1

// for (i = 10; i >= 1; i--) {
//     console.log(i);
// }

// // Example 1: Fixed Version - Proper Updation

// for (i = 0; i <= 5; i++) {
//     console.log(i);
// }

// // Example 2: Fixed Version - Correct Direction
// for (i = 10; i >= 0; i--) {
//     console.log(i);
// }

// let count = 0;
// while (count < 5) {
//     console.log(count);
//     count++;
// }

// // Example 1: Basic Nested Loop
// for (let i = 1; i <= 5; i++) {
//     console.log(`Outer loop : ${i}`);
//     for (j = 1; j <= 5; j++) {
//         console.log(`Inner loop : ${j}`);
//     }
// }

// for (i = 1; i <= 5; i++) {
//     let row = "";
//     for (j = 1; j <= 5; j++) {
//         row = row + (i * j) + "\t"
//     }
//     console.log(row);
// }

// for (i = 1; i <= 5; i++) {
//     let pattern = ""
//     for (j = 1; j <= i; j++) {
//         pattern += "* "
//     }
//     console.log(pattern);
// }


// for (let row = 1; row <= 4; row++) {
//     let line = ""
//     for (let col = 1; col <= 4; col++) {
//         line += `(${row},${col}) `;
//     }
//     console.log(line);
// }

// // Example 5: Inverted Triangle Pattern

// for (let i = 5; i >= 1; i--) {
//     let pattern = "";
//     for (let j = 1; j <= i; j++) {
//         pattern += "* ";
//     }
//     console.log(pattern);
// }


// // The while Loop
// // The while loop is used when you want to execute code as long as a condition is true, especially when you
// // don't know in advance how many iterations you'll need.

// i = 1;
// while (i <= 5) {
//     console.log(i);
//     i++
// }

// // Example 2: Sum Numbers Until Target Reached

// let sum = 0;//1,
// let num = 1;//2

// while (sum < 50) {
//     sum = sum + num
//     num++;
// }

// console.log(sum);

// // Example 3: Password Validation (Simplified)

// let password = "";
// let attempts = 0;

// while (password !== "secret123" && attempts < 3) {
//     // password = prompt("Enter the password")
//     attempts++
//     if (password === "secret123") {
//         console.log("Access granted");
//     }
//     else if (attempts < 3) {
//         console.log(`Access denied ${attempts} left`)
//     }
//     else {
//         console.log("Access denied too may attempts");
//     }
// }


// // Example 4: Halving Until Below Threshold

// let number = 1000;
// while (number > 1) {
//     number = number / 2;
//     console.log(number);
// }


// // Example 5: Finding First Power of 2 Greater Than Value
// let target = 1000;
// let power = 1;
// let exponent = 0;

// while (power <= target) {
//     exponent++;
//     power = 2 ** exponent;
// }
// console.log(`2**${exponent} = ${power} is the first power of 2 greater than ${target}`);

// // The do...while Loop

// // let choice;
// // do {
// //     console.log("Menu:");
// //     console.log("1. Play");
// //     console.log("2. Settings");
// //     console.log("3. Exit");
// //     choice = prompt("Enter your choice:");

// //     if (choice === "1") {
// //         console.log("Starting game...");
// //     } else if (choice === "2") {
// //         console.log("Opening settings...");
// //     }
// // } while (choice !== "3");
// // console.log("Goodbye!");


// // Example 2: Dice Roll Until Six
// let roll;
// attempts = 0;
// do {
//     roll = Math.floor(Math.random() * 6) + 1; // Random 1-6
//     attempts++;
//     console.log(`Roll ${attempts}: ${roll}`);
// } while (roll !== 6);
// console.log(`Got a 6 after ${attempts} attempts!`);


// // Example 3: Input Validation - Must Be Positive

// number;
// do {
//     //  number = prompt("Enter a positive number:");
//     number = Number(number);

//     if (number <= 0 || isNaN(number)) {
//         console.log("Invalid input. Please enter a positive number.");
//     }
// } while (number <= 0 || isNaN(number));
// console.log(`You entered: ${number}`);

// // Example 4: Countdown with At Least One Execution

// count = 0; // Even though count is 0...
// do {
//     console.log(`Count: ${count}`);
//     count++;
// } while (count < 0); // ...condition is false from the start

// // Example 5: ATM Withdrawal

// // let balance = 1000
// // let continueTransaction;
// // do {
// //     let amount = Number(prompt(`Balance: $${balance}. Enter withdrawal amount:`));
// //     if (amount > 0 && amount <= balance) {
// //         balance -= amount
// //         console.log(`Withdren $${amount},new balance is$${balance}`);
// //     }
// //     continueTransaction = prompt("Another transaction? (yes/no)");
// // } while (continueTransaction === "yes" && balance < 0);
// // {
// //     console.log(`Final balance is $${balance}`);
// //     alert(`Final balance is $${balance},come tomorrow`)
// // }


// // Example 1: Find First Number Divisible by 7

// for (let i = 1; i <= 100; i++) {
//     if (i % 7 === 0) {
//         console.log(`First number divisible by 7: ${i}`);
//         break; // Stop searching once found
//     }
// }

// // Example 2: Search in Array
// fruits = ["apple", "banana", "orange", "grape", "mango"];
// let searchFor = "orange";
// let found = false;
// for (let i = 0; i < fruits.length; i++) {
//     if (fruits[i] === searchFor) {
//         console.log(`Found ${searchFor} at index ${i}`);
//         found = true;
//         break; // No need to continue searching
//     }
// }
// if (!found) {
//     console.log(`${searchFor} not found`);
// }

// // Example 3: Password Attempts Limit
// let correctPassword = "secret123";
// let maxAttempts = 3;
// for (let attempt = 1; attempt <= maxAttempts; attempt++) {
//     // let password = prompt(`Attempt ${attempt}: Enter password`);
//     // 
//     if (password === correctPassword) {
//         console.log("Access granted!");
//         break; // Exit loop on successful login
//     } else if (attempt === maxAttempts) {
//         console.log("Access denied. No more attempts.");
//     } else {
//         console.log("Wrong password. Try again.");
//     }
// }

// // The continue Statement

// // Example 4: Print Numbers, Skip 3

// // for (i = 0; i <= 5; i++) {
// //     if (i === 1) {
// //         continue
// //     }
// //     console.log(i);
// // }


// // Example 5: Print Only Even Numbers Using continue

// for (let i = 1; i <= 10; i++) {
//     if (i % 2 == 1) {
//         continue
//     }
//     console.log(i);
// }
// // Iterating Over Arrays
// // Loops are essential for accessing and processing every element in an array.
// // Using for Loop with .length
// // The most common pattern for iterating through arrays.
// // Example 1: Print All Array Elements

// let cities = ["London", "Paris", "Tokyo", "New York", "Sydney"];
// for (i = 0; i < cities.length; i++) {
//     console.log(cities[i]);
// }

// // Example 2: Calculate Sum of Numbers
// scores = [85, 92, 78, 95, 88];
// sum = 0;
// for (i = 0; i < scores.length; i++) {
//     sum += scores[i];
// }
// console.log(sum);

// let average = sum / scores.length;
// console.log(`Total: ${sum}, Average: ${average}`);
// // Example 3: Find Maximum Value

// numbers = [23, 67, 12, 89, 45, 91, 34];
// let max = numbers[0]; // Start with first element

// for (i = 1; i < numbers.length; i++) {
//     if (max < numbers[i])
//         max = numbers[i]
// }
// console.log(max);
// // Example 4: Reverse Print an Array

// colors = ["red", "green", "blue", "yellow"];

// for (i = colors.length - 1; i >= 0; i--) {
//     console.log(colors[i]);
// }


// // Example 5: Filter Array (Create New Array with Conditions)

// let ages = [12, 25, 17, 30, 15, 40, 19];
// let adults = [];
// for (let i = 0; i < ages.length; i++) {
//     if (ages[i] >= 18) {
//         adults.push(ages[i]);
//     }
// }
// console.log("Adults:", adults);

// // Example 6: Iterate Through 2D Array
// // Explanation: Outer loop iterates through teams, inner loop iterates through members.
// ages = [12, 25, 17, 30, 15, 40, 19];
// adults = [];
// for (let i = 0; i < ages.length; i++) {
//     if (ages[i] >= 18) {
//         adults.push(ages[i]);
//     }
// }
// console.log("Adults:", adults);
// // Output: Adults: [25, 30, 40, 19]
// // javascript
// let teams = [
//     ["Alice", "Bob"],
//     ["Charlie", "David"],
//     ["Eve", "Frank"]
// ];
// for (let i = 0; i < teams.length; i++) {
//     console.log(`Team ${i + 1}:`);
//     for (let j = 0; j < teams[i].length; j++) {
//         console.log(` - ${teams[i][j]}`);
//     }
// }

// // Example 7: 2D Array - Student Grades

// let grades = [
//     [85, 90, 78], // Student 1's scores
//     [92, 88, 95], // Student 2's scores
//     [76, 82, 80] // Student 3's scores
// ];

// for (i = 0; i < grades.length; i++) {
//     let sum = 0;
//     for (j = 0; j < grades[i].length; j++) {
//         sum += grades[i][j]
//     }
//     console.log(sum);
// }

// let matrix1 = [[1, 2], [3, 4]];
// let matrix2 = [[5, 6], [7, 8]];
// result = [];
// for (let i = 0; i < matrix1.length; i++) {
//     result[i] = [];
//     for (let j = 0; j < matrix1[i].length; j++) {
//         result[i][j] = matrix1[i][j] + matrix2[i][j];
//     }
// }
// console.log(result);

// // Example 3: Iterate Through String
// word = "JavaScript";
// for (let char of word) {
//     console.log(char);
// }

// // Example 4: Count Vowels in String

// sentence = "Hello World";
// let vowels = "aeiouAEIOU";
// count = 0;
// for (let char of sentence) {
//     if (vowels.includes(char)) {
//         count++;
//     }
// }
// console.log(`Number of vowels: ${count}`);

// // Example 5: Nested for...of with 2D Array

// let departments = [
//     ["Alice", "Bob", "Charlie"],
//     ["David", "Eve"],
//     ["Frank", "Grace", "Henry", "Ivy"]
// ];

// for (const department of departments) {
//     for (const employee of department) {
//         console.log(employee);
//     }
// }


// // Practical Application: Guessing Game
// // Let's build a simple interactive game that demonstrates real-world loop usage.
// // Example 1: Favorite Movie Guessing Game

// let favoriteMovie = "Inception";
// let guess = "";

// while (guess !== favoriteMovie && guess !== "exit") {
//     // guess = prompt("Guess the movie or type exit")
//     if (guess === favoriteMovie) {
//         console.log("congrats you guess it correct");
//     }
//     else if (guess === "exit") {
//         alert("you failed")
//     }

//     else {
//         console.log("wrong try again");
//     }
// }
// // Example 2: Number Guessing Game with Hints

// let secretNumber = Math.floor(Math.random() * 100) + 1; // Random 1-100
// guess = 0;
// console.log(secretNumber);
// attempts = 0;
// while (guess !== secretNumber) {
//     // guess = Number(prompt("Guess a number between 1 and 100:"));
//     attempts++;

//     if (guess === secretNumber) {
//         console.log(`🎉 Correct! You guessed it in ${attempts} attempts!`);
//     } else if (guess < secretNumber) {
//         console.log("📈📈 Too low!  Try higher .")
//     } else {
//         console.log("📉📉 Too high! Try lower.");
//     }
// }
// // Example 3: Word Scramble Game
// words = ["javascript", "programming", "computer", "developer"];
// word = words[Math.floor(Math.random() * words.length)];
// let scrambled = word.split('').sort(() => Math.random() - 0.5).join('');
// console.log(`Unscramble this word: ${scrambled}`);
// guess = "";
// while (guess !== word) {
//     // guess = prompt("Your answer:").toLowerCase();

//     if (guess === word) {
//         console.log("✅ Correct!");
//     } else {
//         console.log("❌ Try again!");
//     }
// }
// // Example 4: Rock Paper Scissors (Best of 3)

// let playerWins = 0;
// let computerWins = 0;
// let choices = ["rock", "paper", "scissors"];
// while (playerWins < 2 && computerWins < 2) {
//     // let playerChoice = prompt("Choose: rock, paper, or scissors").toLowerCase();
//     let computerChoice = choices[Math.floor(Math.random() * 3)];

//     console.log(`You: ${playerChoice}, Computer: ${computerChoice}`);

//     if (playerChoice === computerChoice) {
//         console.log("It's a tie!");
//     } else if (
//         (playerChoice === "rock" && computerChoice === "scissors") ||
//         (playerChoice === "paper" && computerChoice === "rock") ||
//         (playerChoice === "scissors" && computerChoice === "paper")
//     ) {
//         playerWins++;
//         console.log(`You win this round! Score: You ${playerWins} - ${computerWins} Computer`);
//     } else {
//         computerWins++;
//         console.log(`Computer wins this round! Score: You ${playerWins} - ${computerWins} Computer`);
//     }
// }
// if (playerWins > computerWins) {
//     console.log("🎉 You won the game!");
// } else {
//     console.log("💻 Computer won the game!");
// }

// Example 5: Simple Quiz Game

let questions = [
    { q: "What is 5 + 3?", a: "8" },
    { q: "Capital of France?", a: "paris" },
    { q: "How many days in a week?", a: "7" }
];
let score = 0;
for (let item of questions) {
    let answer = prompt(item.q).toLowerCase();

    if (answer === item.a.toLowerCase()) {
        console.log("✅ Correct!");
        score++;
    } else {
        console.log(`❌ Wrong! The answer was ${item.a}`);
    }
}
console.log(`Final Score: ${score}/${questions.length}`);