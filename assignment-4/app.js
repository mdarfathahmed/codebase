// Section 1: String Methods (.trim(), Case Conversion
// Question 1: Create a variable userInput with the value " HeLLo JaVaScRiPt " . Use string methods to:
// Remove the extra spaces
// Convert the entire string to lowercase
// Store the result in a new variable called cleanInput
// Print both userInput and cleanInput to see the difference

let userInput = " HeLLo JaVaScRiPt "
let cleanInput = userInput.trim().toLowerCase();
console.log(userInput);
console.log(cleanInput);

// Question 2: You have a variable email with the value " USER@EXAMPLE.COM " . Clean this email by:
// Removing leading and trailing spaces
// Converting it to all lowercase
// Store the result in a variable called formattedEmail
// Print the result

let email = " USER@EXAMPLE.COM ";
let formattedEmail = email.trim().toLowerCase();
console.log(formattedEmail);


// Section 2: indexOf() Method
// Question 1: Create a string sentence = "JavaScript is awesome and JavaScript is fun" . Use the indexOf() method
// to:
// Find the position of the word "awesome"
// Find the position of the first occurrence of "JavaScript"
// Try to find the word "Python" and see what value you get
// Print all three results with appropriate labels

let sentence = "JavaScript is awesome and JavaScript is fun";
let wordAwesome = sentence.indexOf("awesome")
console.log(wordAwesome);
let wordJavascript = sentence.indexOf("JavaScript")
console.log(wordJavascript);

let pythonSentence = "JavaScript is awesome and JavaScript is fun";
pythonSentence = pythonSentence.replaceAll("JavaScript", "Python")
console.log(pythonSentence);

let wordPython = pythonSentence.indexOf("Python")
console.log(wordPython);

// Question 2: Create a variable message = "Welcome to coding class" . Write code to:
// Check if the word "coding" exists in the message using indexOf()
// If it exists (hint: check if indexOf doesn't return -1), print "Found coding!"
// If it doesn't exist, print "Coding not found"


let message = "Welcome to coding class";
let isCodingExist = message.indexOf("coding")
console.log(isCodingExist);
if (isCodingExist) {
    console.log("Found coding!");
}
else {
    console.log("Coding not found");
}
// Section 3: Method Chaining

// Question 1: Create a variable rawData = " MESSY iNpuT " . Use method chaining to:
// Remove the spaces
// Convert to lowercase
// Do all of this in a single line
// Store the result in a variable called processedData
// Print both the original and processed versions

let rawData = " MESSY iNpuT ";
let processedData = rawData.trim().toLowerCase();
console.log(rawData);
console.log(processedData);

// Question 2: You have a password input: password = " MyP@ssw0rd123 " . Use method chaining to:
// Remove spaces
// Convert to uppercase
// Slice only the first 8 characters
// Store the result in securePassword
// Print the result

let password = " MyP@ssw0rd123 ";
let securePassword = password.trim().toUpperCase().slice(0, 8)
console.log(securePassword, securePassword.length);

// Section 4: String Slicing
// Question 1: Create a variable fullName = "Alexander Hamilton" . Use the slice() method to:
// Extract just the first name (characters 0 to 9)
// Extract just the last name (characters from index 10 onwards)
// Store them in variables firstName and lastName
// Print both names

let fullName = "Alexander Hamilton";
let firstName = fullName.slice(0, 9)
console.log(firstName);

let lastName = fullName.slice(10)
console.log(lastName);

// Question 2: You have a phone number stored as phone = "9876543210" . Use slice() to:
// Extract the first 3 digits
// Extract the last 4 digits
// Store them in variables areaCode and lastFour
// Print them in this format: "Area code: XXX, Last four: XXXX"
let phone = "9876543210"
let areaCode = phone.slice(0, 3)
console.log(`Area code : ${areaCode}`);

let lastFour = phone.slice(6)
console.log(`Last four : ${lastFour}`);

// Section 5: Replace Method
// Question 1: Create a string announcement = "The event will happen on Monday and Monday only" . Use the
// replace() method to:
// Replace the first occurrence of "Monday" with "Friday"
// Store the result in a variable called updatedAnnouncement
// Print both the original and updated announcement
// Notice that only the first "Monday" was replaced

let announcement = "The event will happen on Monday and Monday only";
let updatedAnnouncement = announcement.replace("Monday", "Friday")
console.log(announcement);
console.log(updatedAnnouncement);


// Question 2: You have a template message: template = "Hello NAME, welcome to our website" . Use the replace()
// method to:
// Replace "NAME" with "Alice"
// Store the result in a variable called personalizedMessage
// Print the personalized message


let template = "Hello NAME, welcome to our website";
let personalizedMessage = template.replace("NAME", "Alice")
console.log(personalizedMessage);


// Section 6: Basic Arrays
// Question 1: Create an array called colors with the values: "red", "green", "blue", "yellow". Then:
// Print the entire array
// Print the first color
// Print the last color using the length property
// Print the total number of colors

let colors = ["red", "green", "blue", "yellow"]
console.log(colors);
console.log(colors[colors.length - 1]);
console.log(colors.length);

// Question 2: Create an array called scores with the values: 85, 92, 78, 90, 88. Then:
// Print the score at index 2
// Change the first score to 95
// Print the modified array
// Add up the first two scores and print the sum

let scores = [85, 92, 78, 90, 88]
console.log(scores[2]);
console.log(scores[0] = 95);
console.log(scores);
let sumArray = scores[0] + scores[1]
console.log(sumArray);

// Section 7: Array Methods (push, pop, shift, unshift)
// Question 1: Start with an empty array called playlist . Then:
// Use push() to add "Song1" to the array
// Use push() to add "Song2" to the array
// Use pop() to remove the last song and store it in a variable
// Use unshift() to add "Song0" to the beginning
// Print the final playlist and the removed song

let playlist = []
playlist.push("Song1")
playlist.push("Song2")

let lastSong = playlist.pop()
playlist.unshift("Song0")
console.log(playlist);


// Question 2: Create an array queue = ["First", "Second", "Third"] . Then:
// Use shift() to remove the first person and store it in a variable served
// Use push() to add "Fourth" to the end of the queue
// Use shift() again to remove the next person
// Print the remaining queue and all the people who were served

let queue = ["First", "Second", "Third"];
let served1 = queue.shift();
queue.push("Fourth");
let served2 = queue.shift();
console.log(queue);
console.log(served1);
console.log(served2);

// Section 8: Search Methods (indexOf, includes)
// Question 1: Create an array fruits = ["apple", "banana", "mango", "orange", "banana"] . Then:
// Use indexOf() to find the position of "mango"
// Use indexOf() to find the position of "banana" (first occurrence)
// Use indexOf() to search for "grape" (not in array)
// Print all three results

let fruits = ["apple", "banana", "mango", "orange", "banana"];
console.log(fruits.indexOf("mango"));
console.log(fruits.indexOf("banana"));
console.log(fruits.indexOf("grape"));

// Question 2: Create an array inventory = ["laptop", "mouse", "keyboard", "monitor"] . Then:
// Use includes() to check if "mouse" is in the inventory
// Use includes() to check if "printer" is in the inventory
// Print appropriate messages like "Mouse is available" or "Printer is not available"

let inventory = ["laptop", "mouse", "keyboard", "monitor"];
let isMousePresent = inventory.includes("mouse") ? "Mouse is available" : ""
console.log(inventory.includes("mouse"));
console.log(isMousePresent);
let isPrinterAvailable = inventory.includes("printer") ? "" : "Printer is not available"
console.log(isPrinterAvailable);


// Section 9: Concat and Reverse
// Question 1: Create two arrays:
// morningClasses = ["Math", "English", "Science"]
// afternoonClasses = ["History", "Art", "PE"]
// Then:
// Use concat() to combine both arrays into a new array called fullSchedule
// Print the full schedule
// Print the total number of classes


let morningClasses = ["Math", "English", "Science"];
let afternoonClasses = ["History", "Art", "PE"];

let fullSchedule = morningClasses.concat(afternoonClasses)
console.log(fullSchedule);
console.log(fullSchedule.length);

// Question 2: Create an array numbers = [1, 2, 3, 4, 5] . Then:
// Use reverse() to reverse the array
// Print the reversed array
// Notice: check if the original array was modified or not by printing numbers again

let numbers = [1, 2, 3, 4, 5];
let reverseArray = numbers.reverse()
console.log(numbers);
console.log(reverseArray);
if (reverseArray) {
    console.log(numbers);
}


// Section 10: The splice() Method
// Question 1: Create an array months = ["Jan", "Feb", "Mar", "May", "Jun"] . Notice "Apr" is missing. Use splice()
// to:
// Insert "Apr" at the correct position (index 3)
// Print the corrected array
// Verify that April is now between March and May


let months = ["Jan", "Feb", "Mar", "May", "Jun"];
months.splice(3, 0, "Apr")
console.log(months);
console.log(months[3] === "Apr" && months[4] === "May" && months[2] === "Mar");

// Question 2: Create an array students = ["Alice", "Bob", "Charlie", "David", "Eve"] . Then:
// Use splice() to remove "Charlie" (at index 2)
// Use splice() to add "Frank" and "Grace" at index 2
// Print the final array

let students = ["Alice", "Bob", "Charlie", "David", "Eve"];
// splice(start: number, deleteCount?: number): string[]
students.splice(2, 1);
console.log(students);
students.splice(2, 0, "Frank", "Grace")
console.log(students);

// Section 11: Array References
// Question 1: Create an array original = [1, 2, 3] . Then:
// Create a variable reference and assign original to it
// Modify reference[0] to 99
// Print both original and reference
// Explain in a comment what happened and why

let original = [1, 2, 3];
let reference = original
console.log(reference);
reference[0] = 99;
console.log(original);
console.log(reference);

// Question 2: Create two separate arrays:
// arr1 = [1, 2, 3]
// arr2 = [1, 2, 3]
// Then:
// Compare arr1 == arr2 and print the result
// Compare arr1 === arr2 and print the result
// Explain in a comment why the comparisons return false even though the values are identical

let arr1 = [1, 2, 3]
let arr2 = [1, 2, 3]

console.log(arr1 == arr2);
console.log(arr1 === arr2);
// arrays are compared by their reference not by their values

// Section 12: Nested Arrays
// Question 1: Create a nested array representing a simple tic-tac-toe board:
// Then:
// Print the value at row 0, column 1 (should be "O")
// Print the value at row 2, column 2 (should be "X")
// Change the center position (row 1, column 1) to "O"
// Print the entire board
let board = [
    ["X", "O", "X"],
    ["O", "X", "O"],
    ["X", "O", "X"]
];
console.log(board[0][1]);
console.log(board[2][2]);
console.log(board[1][1] = "O");
console.log(board);

// let scores = [
//  ["Alice", 85, 90, 92],
//  ["Bob", 78, 85, 88],
//  ["Charlie", 92, 88, 95]
// ];
// Print Charlie's name
// Calculate and print Bob's average score (all three scores added and divided by 3)
// Change Bob's first score from 78 to 82 and print the updated array

scores = [
    ["Alice", 85, 90, 92],
    ["Bob", 78, 85, 88],
    ["Charlie", 92, 88, 95]
];
console.log(`Alice's 2nd test score is : ${scores[0][2]}`);
console.log(`Bob's avg score is : ${scores[1][1] + scores[1][2] + scores[1][3] / 3}`);
scores[1][1] = 82;
console.table(scores);


let st_id = prompt("Enter your student ID : ").toUpperCase();
let yearOfBatch = st_id.slice(0, 2)
console.log(yearOfBatch);
let collegeCode = st_id.slice(2, 4)
console.log(collegeCode);
let section = st_id.slice(4, 7)
console.log(section);
let rollNumber = st_id.slice(7, 10)
console.log(rollNumber);

switch (yearOfBatch) {
    case "20":
        alert(`Your year of batch is : ${yearOfBatch}`);
        break;
    case "21":
        alert(`Your year of batch is : ${yearOfBatch}`);
        break;
    case "22":
        alert(`Your year of batch is : ${yearOfBatch}`);
        break;
    case "23":
        alert(`Your year of batch is : ${yearOfBatch}`);
        break;
    case "24":
        alert(`Your year of batch is : ${yearOfBatch}`);
        break;
    case "25":
        alert(`Your year of batch is : ${yearOfBatch}`);
        break;
    default:
        alert("Invalid student ID");
}

switch (collegeCode) {
    case "B4":
        alert(`Your college code is : ${collegeCode} (Engineering)`);
        break;
    case "B5":
        alert(`Your college code is : ${collegeCode} (Business)`);
        break;
    case "B6":
        alert(`Your college code is : ${collegeCode} (Arts)`);
        break;
    case "B7":
        alert(`Your college code is : ${collegeCode} (Science)`);
        break;
    case "B8":
        alert(`Your college code is : ${collegeCode} (Civics)`);
        break;
    case "B9":
        alert(`Your college code is : ${collegeCode} (Accounts)`);
        break;
    default:
        alert("Invalid college code");
}
switch (section) {
    case "1A0":
        alert(`Your section is : ${section}`);
        break;
    case "2A0":
        alert(`Your section is : ${section}`);
        break;
    case "3A0":
        alert(`Your section is : ${section}`);
        break;
    case "4A0":
        alert(`Your section is : ${section}`);
        break;
    case "5A0":
        alert(`Your section is : ${section}`);
        break;
    default:
        alert("Invalid section");
}
alert(`Your roll number is : ${rollNumber}`);

