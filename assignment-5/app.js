// // JavaScript Day 4.1: Advanced Array Methods - Assignment
// // Section 1: Array slice() Method


// let numbers = [10, 20, 30, 40, 50, 60, 70];
// let slicedNum = numbers.slice(2, 5)
// console.log(slicedNum);
// let slicedNum1 = numbers.slice(-3)
// console.log(slicedNum1);
// console.log(numbers);


// // Question 2: You have a playlist: songs = ["Song1", "Song2", "Song3", "Song4", "Song5", "Song6"] . Then:
// // Use slice() to create a "morning playlist" with the first 3 songs
// // Use slice() to create an "evening playlist" with the last 2 songs
// // Use slice() with negative index to get all songs except the first one
// // Print all three playlists


// let songs = ["Song1", "Song2", "Song3", "Song4", "Song5", "Song6"];
// let morningPlaylist = songs.slice(0, 3)
// console.log(morningPlaylist);
// let eveningPlaylist = songs.slice(-2)
// console.log(eveningPlaylist);
// let allSongsExceptFirst = songs.slice(-5)
// console.log(allSongsExceptFirst);

// // Section 2: Advanced splice() Usage
// // Question 1: Create an array colors = ["red", "green", "blue", "yellow", "purple", "orange"] . Then:
// // Use splice() to remove "blue" and "yellow" (2 elements starting at index 2)
// // Store the removed elements in a variable
// // Print both the removed elements and the modified array

// let colors = ["red", "green", "blue", "yellow", "purple", "orange"];
// let removeElem = colors.splice(2, 2);
// console.log(removeElem);
// console.log(colors);

// // Question 2: You have an array numbers = [1, 2, 3, 7, 8, 9] . Use splice() to:
// // Insert 4, 5, and 6 at index 3 (without deleting anything)
// // Print the corrected array
// // Verify that the array now contains [1, 2, 3, 4, 5, 6, 7, 8, 9]

// numbers = [1, 2, 3, 7, 8, 9];
// numbers.splice(3, 0, 4, 5, 6)
// console.log(numbers);

// // Section 3: Array sort() Method
// // Question 1: Create an array fruits = ["banana", "apple", "mango", "cherry", "orange"] . Then:
// // Sort the array alphabetically
// // Print the sorted array
// // Try creating another array with numbers nums = [5, 10, 1, 100, 25] and sort it
// // Notice the result and print it (observe how numbers are sorted as strings)

// let fruits = ["banana", "apple", "mango", "cherry", "orange"];
// let sortedFruits = fruits.sort((a, b) => {
//     return a.toLowerCase().localeCompare(b.toLowerCase())
// }
// )
// console.log(sortedFruits);
// let nums = [5, 10, 1, 100, 25];
// let sortedNums = nums.sort((a, b) => {
//     return a - b
// }
// )
// console.log(sortedNums);

// // Question 2: Create an array scores = [78, 92, 85, 88, 95, 73] . Then:
// // Sort the array in ascending order using sort((a, b) => a - b)
// // Print the sorted scores
// // Now sort the same array in descending order using sort((a, b) => b - a)
// // Print the highest and lowest scores


// let scores = [78, 92, 85, 88, 95, 73];
// let sortedScores = scores.sort((a, b) => a - b)
// console.log(sortedScores);

// let largestScore = scores[scores.length - 1];
// console.log(largestScore);

// console.log(scores[0]);

// // Section 4: Array join() Method
// // Question 1: Create an array words = ["JavaScript", "is", "awesome"] . Then:
// // Use join(" ") to create a sentence with spaces
// // Use join("-") to create a hyphenated string
// // Use join("") to concatenate all words without spaces
// // Print all three results

// let words = ["JavaScript", "is", "awesome"];
// let joinSentence = words.join(" ")
// console.log(joinSentence);

// let hyphenated_string = words.join("-")
// console.log(hyphenated_string);

// let concatenateWords = words.join("")
// console.log(concatenateWords);


// // Question 2: You have a date stored as dateArray = ["2024", "12", "25"] . Then:
// // Use join("/") to create a date string in format: "2024/12/25"
// // Use join("-") to create a date string in format: "2024-12-25"
// // Create a time array time = ["14", "30", "00"] and use join(":") to format it
// // Print all formatted strings

// let dateArray = ["2024", "12", "25"];
// let date_string = dateArray.join("/")
// console.log(date_string);
// let hyphenated_date = dateArray.join("-")
// console.log(hyphenated_date);

// // Section 5: Array toString() Method
// // Question 1: Create an array numbers = [1, 2, 3, 4, 5] . Then:
// // Use toString() to convert it to a string
// // Print the result and check its type using typeof
// // Compare the result with join() without arguments
// // Explain the difference in a comment

// numbers = [1, 2, 3, 4, 5];
// let numString = numbers.toString()
// console.log(numString, typeof numString);
// console.log(numString === numbers.join());
// //noth gives same results

// // Question 2: Create a nested array grid = [[1, 2], [3, 4], [5, 6]] . Then:
// // Use toString() on the nested array
// // Print the result
// // Notice how nested arrays are flattened
// // Try the same with join() and observe the difference


// let grid = [[1, 2], [3, 4], [5, 6]];
// let nestedArray = grid.toString();
// let joinArray = grid.join();
// console.log(nestedArray);
// console.log(joinArray);


// // Section 6: Array() Constructor
// // Question 1: Create arrays using the Array constructor:
// // Create an empty array using new Array()
// // Create an array with length 5 using new Array(5)
// // Create an array with elements [10, 20, 30] using new Array(10, 20, 30)
// // Print all three arrays and their lengths

// let emptyArray = new Array()
// let lengthArray = new Array(5)
// let elements = new Array(10, 20, 30)
// console.log(emptyArray, emptyArray.length);
// console.log(lengthArray, lengthArray.length);
// console.log(elements, elements.length);

// // Question 2: Create an array using new Array(4) . Then:
// // Fill it manually by assigning values at each index: "a", "b", "c", "d"
// // Print the filled array
// // Now create the same array using array literal ["a", "b", "c", "d"]
// // Compare which method is easier

// emptyArray = new Array(4)
// emptyArray[0] = "a"
// emptyArray[1] = "b"
// emptyArray[2] = "c"
// emptyArray[3] = "d"
// console.log(emptyArray);

// let array = ["a", "b", "c", "d"]
// console.log(array);
// //array with literals is the best method to create an array

// // Section 7: Array.isArray() Method
// // Question 1: Test Array.isArray() on different values:
// // Test it on [1, 2, 3]
// // Test it on "hello"
// // Test it on 123
// // Test it on { name: "John" }
// // Print all results with appropriate labels
// console.log(Array.isArray([1, 2, 3])); // true
// console.log(Array.isArray("hello")); // false
// console.log(Array.isArray(123)); // false
// console.log(Array.isArray({ name: "John" })); // false

// // Question 2: Create a function checkArray(input) that uses Array.isArray() to:
// function checkArray(input) {
//     return Array.isArray(input);
// }
// console.log(checkArray([1, 2, 3])); // true
// console.log(checkArray("hello")); // false


// // Question 2: Create a variable data that could be either an array or a string. Set it to [1, 2, 3] . Then:
// // Use Array.isArray() to check if it's an array
// // If it's an array, print "It's an array with X elements" (where X is the length)
// // If it's not an array, print "Not an array"
// // Now change data to "hello" and test again

// let data = [1, 2, 3]
// console.log(Array.isArray(data));
// if (Array.isArray(data)) {
//     console.log(`It's an array with ${data.length} elements`);
// }
// else {
//     console.log("Not an array");
// }
// data = "hello"
// if (Array.isArray(data)) {
//     console.log(`It's an array with ${data.length} elements`);
// }
// else {
//     console.log("Not an array");
// }


// // Section 8: Multi-dimensional Arrays - Part 1
// // Question 1: Create a 2D array representing a simple grid:
// // Then:
// // Print the element at row 0, column 2
// // Print the element at row 2, column 0
// // Print the center element (row 1, column 1)
// // Change the center element to 50 and print the entire matrix

// // Print who is sitting at row 0, column 1
// // Print who is sitting at row 1, column 2
// // Swap the positions of Alice and Frank
// // Print the updated seating chart
// // javascript
// // let matrix = [
// //  [1, 2, 3],
// //  [4, 5, 6],
// //  [7, 8, 9]
// // ];

// let matrix = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ];
// console.log(matrix[0][2]);
// console.log(matrix[2][0]);
// console.log(matrix[1][1]);
// console.log(matrix[1][1] = 50);
// console.log(matrix);


// // Question 2: Create a seating chart:
// // Then:
// // Print who is sitting at row 0, column 1
// // Print who is sitting at row 1, column 2
// // Swap the positions of Alice and Frank
// // Print the updated seating chart

// let seats = [
//     ["Alice", "Bob", "Charlie"],
//     ["David", "Eve", "Frank"]
// ];

// console.log(`${seats[0][1]} is sitting at row 0 column 1`);
// console.log(`${seats[1][2]} is sitting at row 1 column 2`);

// (seats[0][0] = "Frank");
// // console.log(seats);
// seats[1][2] = "Alice"
// console.log(seats);

// // Section 9: Multi-dimensional Arrays - Part 2
// // Question 1: Create a student grades array:
// // Then:
// // Print John's second test score
// // Print Sarah's name
// // Calculate Mike's total score (sum of all three test scores)
// // Print the results

// let grades = [
//     ["John", 85, 90, 88],
//     ["Sarah", 92, 88, 95],
//     ["Mike", 78, 85, 80]
// ];
// console.log(`${grades[0][0]}'s second test score is ${grades[0][2]}`);
// console.log(grades[1][0]);
// console.log(`${grades[2][0]}'s total score is ${grades[2][1] + grades[2][2] + grades[2][3]}`);

// // Question 2: Create a 2D array for a tic-tac-toe game:
// // Then:
// // Print the top-left corner (row 0, column 0)
// // Print the center position (row 1, column 1)
// // Change the bottom-right corner to "O"
// // Print each row on a separate line

// let game = [
//     ["X", "O", "X"],
//     ["O", "X", "O"],
//     ["O", "X", "X"]
// ];
// console.log(game[0][0]);
// console.log(game[1][1]);
// console.log(game[2][2] = "O");
// console.log(game[0])
// console.log(game[1])
// console.log(game[2])



// // Section 10: Array Length Property
// // Question 1: Create an array items = [10, 20, 30, 40, 50] . Then:
// // Print its length
// // Manually change the length to 3 using items.length = 3
// // Print the array and observe what happened
// // Try to access items[4] and print the result

// let items = [10, 20, 30, 40, 50];
// console.log(items.length);
// items.length = 3
// console.log(items);//-->array length is dcreased
// console.log(items[4]);

// // Question 2: Create an array numbers = [1, 2, 3] . Then:
// // Add an element at index 10: numbers[10] = 99
// // Print the array and its length
// // Print the element at index 5
// // Explain what you observe about the empty slots

// numbers = [1, 2, 3];
// numbers[10] = 99
// console.log(numbers, numbers.length);
// //empty slots are empty from index number 3 to 9

// // Section 11: Combining Multiple Array Methods
// // Question 1: Create an array words = [" hello ", " WORLD ", " JavaScript "].Then:
// // Trim each element manually and store in a new array
// // Sort the new array alphabetically
// // Join the sorted array with spaces
// // Print the final result
// words = [" hello ", " WORLD ", " JavaScript "];
// for (let i = 0; i < words.length; i++) {
//     words[i] = words[i].trim()
// }
// let newArray = words.sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase())).join(" ")
// console.log(words);
// console.log(newArray);

// // Question 2: You have two arrays:
// // morningTasks = ["Exercise", "Breakfast", "Study"]
// // eveningTasks = ["Dinner", "Reading", "Sleep"]
// // Combine them using concat() , then:
// // Add "Lunch" at index 3 using splice()
// // Sort the entire task list alphabetically
// // Print the final organized task list

// let morningTasks = ["Exercise", "Breakfast", "Study"]

// let eveningTasks = ["Dinner", "Reading", "Sleep"];

// let combineTasks = morningTasks.concat(eveningTasks)
// console.log(combineTasks);

// let addElement = combineTasks.splice(3, 0, "Lunch")
// console.log(combineTasks.sort((a, b) => {
//     return a.toLowerCase().localeCompare(b.toLowerCase())
// }
// ));

// // Section 12: Array Copying vs References
// // Question 1: Create an array original = [1, 2, 3, 4, 5] . Then:
// // Create reference by assigning original to it
// // Create copy using original.slice()
// // Modify reference[0] to 99
// // Modify copy[0] to 88
// // Print all three arrays and explain what happened

// let original = [1, 2, 3, 4, 5];

// let reference = original
// let copy = original.slice()
// console.log(copy);

// reference[0] = 99
// console.log(reference);
// console.log(original);
// console.log(copy);
// copy[0] = 88
// console.log(copy);
// console.log(reference);
// console.log(original);
// //the reference address are same in both reference and original arrays  and whenever we modify the reference array, it affecting original array


// // Question 2: Create an array colors = ["red", "green", "blue"] . Then:
// // Create two variables palette1 and palette2 , both pointing to colors
// // Use palette1.push("yellow")
// // Print colors , palette1 , and palette2
// // Explain why all three arrays have "yellow"
// colors = ["red", "green", "blue"];
// let palette1, palette2
// palette1 = colors
// palette2 = colors
// console.log(palette1);
// console.log(palette2);
// palette1.push("yellow")
// console.log(colors)
// console.log(palette1);
// console.log(palette2);
// //beacuase these two varaibles array are pointing towards same reference address of colors

// // Section 13: Array Manipulation Patterns
// // Question 1: Create an array numbers = [10, 20, 30, 40, 50] . Perform the following operations:
// // Remove the first element using shift() and save it
// // Add that element to the end using push()
// // Print the rotated array
// // Repeat the process one more time

// numbers = [10, 20, 30, 40, 50];
// numbers.shift()
// numbers.push(10)
// console.log(numbers);

// numbers.shift()
// numbers.push(20)
// console.log(numbers);

// // Question 2: You have an array items = ["apple", "banana", "cherry", "date", "banana"] . Then:
// // Find the index of the first "banana"
// // Remove that "banana" using splice()
// // Print the modified array
// // Check if "banana" still exists using includes()


// items = ["apple", "banana", "cherry", "date", "banana"];
// console.log(items.indexOf("banana"));
// console.log(items.splice(1, 1));
// console.log(items);
// console.log(items.includes("banana"));

// // Section 14: Working with Array Methods Safely
// // Question 1: Create an array data = [5, 10, 15, 20, 25].Then:
// // Before accessing index 7, check if it exists(index < data.length)
// // If it exists, print the value
// // If it doesn't exist, print "Index out of bounds"
// // Try the same check with index 2

// data = [5, 10, 15, 20, 25]
// // console.log(data[7]);
// let index = 7
// if (index < data.length) {
//     console.log(data);
// }
// else {
//     console.log("Index out of bounds");
// }

// // Question 2: You receive data that might be an array or might be something else. Create a variable input = [1, 2,
// // 3] . Then:
// // Use Array.isArray() to check if it's an array
// // If it is an array and has length > 0, print the first element
// // Change input to "hello" and run the same checks
// // Print appropriate messages for both cases

// let input = [1, 2, 3];
// if (Array.isArray(input) && input.length > 0) {
//     console.log(input[0]);
// }

// input = "hello";
// if (Array.isArray(input) && input.length > 0) {
//     console.log(input);
// }
// else {
//     console.log("Not any array");
// }

// // Section 15: Practical Array Applications
// // Question 1: Create a shopping cart system:
// // Start with an empty array cart
// // Add three items: "Laptop", "Mouse", "Keyboard" using push()
// // Print the total number of items
// // Remove the last item using pop() and print what was removed
// // Print the remaining items using join(", ")

// let shoppingCartSystem = []
// shoppingCartSystem.push("Laptop", "Mouse", "Keyboard")
// console.log(shoppingCartSystem);

// console.log(shoppingCartSystem.pop());
// console.log(shoppingCartSystem.join(","));

// // Question 2: Create a high score system:
// // Start with an array highScores = [150, 200, 180, 220, 190]
// // Sort the scores in descending order
// // Print the top score (first element)
// // Use slice() to get the top 3 scores
// // Print "Top 3 scores: " followed by the scores joined with " | "

// let highScores = [150, 200, 180, 220, 190];
// highScores.sort((a, b) => {
//     return b - a
// }
// )
// console.log(highScores);
// let max = highScores[0]
// for (i = 1; i < highScores.length; i++) {
//     if (highScores[i] > max) {
//         max = highScores[i]
//     }
// }
// console.log(max);
// // Use slice() to get the top 3 scores
// console.log(highScores.slice(0, 3).join(" | "));
// // Section 16: Complex Multi-Step Problems
// // Question 1: You have a list of test scores: allScores = [85, 92, 78, 95, 88, 73, 90] . Then:
// // Create a copy of the array using slice()
// // Sort the copy in ascending order
// // Remove the lowest score (first element after sorting)
// // Remove the highest score (last element)
// // Calculate and print the average of the remaining scores


// let allScores = [85, 92, 78, 95, 88, 73, 90];
// copy = allScores.slice()
// console.log(copy);
// copy.sort((a, b) => {
//     return a - b
// }
// )
// console.log(copy);

// // Question 2: Create a task management system:
// // Start with tasks = ["Task1", "Task2", "Task3", "Task4"]
// // Move the first task to the end (simulate completing and re-adding)
// // Insert "Task2.5" between "Task2" and "Task3" using splice()
// // Remove "Task3" from the list
// // Print the final task list with numbered format: "1. Task2" etc. using a counter

// let tasks = ["Task1", "Task2", "Task3", "Task4"];
// let firstTask = tasks.shift()
// let moveToEnd = tasks.push(firstTask)
// console.log(firstTask);
// console.log(tasks);
// // Insert "Task2.5" between "Task2" and "Task3" using splice()
// tasks.splice(1, 0, "Task2.5")
// console.log(tasks);
// (tasks.splice(2, 1));
// console.log(tasks);
// let finalTask = tasks
// // Print the final task list with numbered format: "1. Task2" etc. using a counter
// for (i = 0; i < finalTask.length; i++) {
//     console.log(`${i + 1}. ${finalTask[i]}`);
// }


// // Section 17: Array Edge Cases
// // Question 1: Create an array numbers = [1, 10, 2, 20, 3, 30] . Then:
// // Sort it without a compare function and print the result
// // Now sort it with sort((a, b) => a - b) and print the result
// // Explain in a comment why the results are different

// numbers = [1, 10, 2, 20, 3, 30];

// numbers.sort()
// console.log(numbers);
// numbers.sort((a, b) => {
//     return a - b
// }
// )
// console.log(numbers);
// //without compare function sort does'nt work because it accepts a string and sort it lexicographically but with compare function it sorts numerically

// // Question 2: Create an array with sparse elements: sparse = [1, , , 4, , 6] . Then:
// // Print the length of the array
// // Try to access index 2 and print the result
// // Use push() to add 7 to the end
// // Print the entire array and its new length

// let sparse = [1, , , 4, , 6];
// console.log(sparse.length);
// console.log(sparse[2]);
// sparse.push(7)
// console.log(sparse, sparse.length);

// JavaScript Day 5 - Assignment
// Control Flow with Loops
// Part A: for Loop Basics (15 points)
// Problem 1: Print Numbers (3 points)
// Write a for loop that prints all numbers from 1 to 10.
// Expected Output:
// 1
// 2
// 3
// ...
// 10

for (i = 1; i <= 10; i++) {
    console.log(i);
}


// Problem 2: Print Even Numbers (3 points)
// Write a for loop that prints only even numbers from 2 to 20.
// Expected Output:
// 2
// 4
// 6
// 8
// 10
// 12
// 14
// 16
// 18
// 20


for (i = 2; i <= 20; i++) {
    if (i % 2 == 0) {
        console.log(i);
    }
}


// Problem 3: Countdown (3 points)
// Write a for loop that counts down from 10 to 1, then prints "Blast off!".
// Expected Output:
// 10
// 9
// 8
// ...
// 1
// Blast off!

for (i = 10; i >= 1; i--) {
    console.log(i);
}


// Problem 4: Multiplication Table (3 points)
// Write a for loop that prints the multiplication table of 7 (from 7 × 1 to 7 × 10).
// Expected Output:
// 7 × 1 = 7
// 7 × 2 = 14
// 7 × 3 = 21
// ...
// 7 × 10 = 70

for (i = 1; i <= 10; i++) {
    let res = `7 x ${i} = ${7 * i}`
    console.log(res);
}


// Problem 5: Sum of First N Numbers (3 points)
// Write a for loop that calculates the sum of numbers from 1 to 20. Store the result in a variable called
// sum and print it.
// Expected Output:
// Sum: 210
let sum = 0;
for (i = 1; i <= 20; i++) {
    sum += i
}
console.log(sum);

// Part B: Nested Loops(10 points)
// Problem 6: Number Grid(5 points)
// Use nested for loops to create a 4×4 grid of numbers like this:
for (let i = 1; i <= 4; i++) {
    let row = "";
    for (let j = 1; j <= 4; j++) {
        row += j + " ";
    }
    console.log(row);
}


// Problem 7: Right Triangle Pattern (5 points)
// Use nested for loops to print this star pattern:
// Expected Output:
// *
// * *
// * * *
// * * * *
// * * * * *
for (let i = 1; i <= 5; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) {
        row += "* ";
    }
    console.log(row);
}


// Part C: while and do...while Loops (10 points)
// Problem 8: while Loop - Count to 5 (3 points)
// Write a while loop that prints numbers from 1 to 5.
// Expected Output:
// 1
// 2
// 3
// 4
// 5

count = 0;
while (count < 5) {
    count++
    console.log(count);
}


// Problem 9: while Loop - Sum Until Target (4 points)
// Write a while loop that keeps adding numbers (1, 2, 3, 4...) to a sum until the sum reaches or exceeds
// 50. Print the final sum and how many numbers were added.

let num = 1;
sum = 0;

while (sum < 50) {
    sum += num;
    num++;
}

console.log("Final Sum:", sum);
console.log("Numbers Added:", num - 1);

// do {
//     console.log("Menu:");
//     console.log("1. Hello");
//     console.log("2. exit");

//     choice = prompt("Enter your choice:");
//     if (choice === "1") {
//         console.log("Hello to you too!");
//     }
//     else if (choice === "2" || choice === "exit") {
//         console.log("Goodbye!");
//     }
// } while (choice === "2" && choice !== "exit");



// Part D: break and continue (10 points)
// Problem 11: Using break (5 points)
// Write a for loop that searches for the first number divisible by both 3 and 5 between 1 and 100. Use
// break to stop once found.
// Expected Output:
// First number divisible by both 3 and 5: 15



for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("First number divisible by both 3 and 5:", i);
        break;
    }
}

// Problem 12: Using continue (5 points)
// Write a for loop that prints numbers from 1 to 10, but skips (doesn't print) numbers 3, 6, and 9. Use
// continue .
for (i = 1; i <= 10; i++) {
    if (i === 3 || i === 6 || i === 9) {
        continue
    }

    console.log(i);


}

// let original = [10, 20, 30, 40, 50];
// console.log(original.reverse());

// Part G: Challenge Problems (Bonus: 10 points)
// Problem 20: FizzBuzz (5 points)
// Write a for loop that prints numbers from 1 to 30. But:
// For multiples of 3, print "Fizz" instead of the number
// For multiples of 5, print "Buzz" instead of the number
// For multiples of both 3 and 5, print "FizzBuzz"

for (let i = 1; i <= 30; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log(i);
        console.log("FizzBuzz");
    }
    else if (i % 3 === 0) {
        console.log(i);
        console.log("Fizz");
    }
    else if (i % 5 === 0) {
        console.log(i);
        console.log("Buzz");
    }
}

// Part E: Iterating Over Arrays (15 points)
// (Try this if didn't get, we will discuss this in class)
// Problem 13: Print Array Elements (3 points)
// Given the array below, use a for loop to print each city with its index.
// let cities = ["Mumbai", "Delhi", "Bangalore", "Chennai", "Kolkata"];
// // Write your code here
let cities = ["Mumbai", "Delhi", "Bangalore", "Chennai", "Kolkata"];

for (i = 0; i < cities.length; i++) {
    console.log(`${i}:${cities[i]}`);
}

// Problem 14: Sum of Array (4 points)
// Given the array below, use a for loop to calculate and print the sum of all numbers.
// let numbers = [10, 25, 30, 45, 20];
// Expected Output:

numbers = [10, 25, 30, 45, 20];
console.log(numbers);
sum = 0
for (i = 0; i < numbers.length; i++) {
    sum += numbers[i]
}
console.log(sum);


// Problem 15: Find Maximum in Array (4 points)
// Given the array below, use a for loop to find and print the largest number.
scores = [78, 92, 85, 99, 88, 76];

let max = scores[0]
for (i = 1; i < scores.length; i++) {
    if (max < scores[i]) {
        max = scores[i]
    }
}
console.log(max);