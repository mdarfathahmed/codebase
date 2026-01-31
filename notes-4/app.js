// 1. Introduction to Methods
// Example 1: Using console.log() method
console.log("Hello World");

// Example 2: Using alert() method
alert("Welcome to JavaScript!");

// Example 3: Calling methods on strings
let text = "JavaScript";
text.toUpperCase();

// Example 4: Methods can return values
let message = " hello ";
let cleaned = message.trim();
console.log(cleaned);

// Example 5: Some methods take arguments
let word = "Mountains";
word.slice(0, 5);


// 2. The .trim() Method
// Example 1: Basic trimming
let username = " coding_wizard ";
let clean = username.trim();
console.log(clean);

// Example 2: Trimming user input
let email = " user@example.com ";
let cleanEmail = email.trim();
console.log(cleanEmail);

// Example 3: Only removes leading and trailing spaces
text = " hello world ";
console.log(text.trim());

// Example 4: Original string unchanged
let original = " test ";
let trimmed = original.trim();
console.log(original);
console.log(trimmed);

// Example 5: Trimming empty spaces
let input = " ";
console.log(input.trim());


// 3. Strings are Immutable
// Example 1: String methods return new strings
let greeting = "hello";
greeting.toUpperCase();
console.log(greeting);

// Example 2: Must store the result
message = "javascript";
let upper = message.toUpperCase();
console.log(message);
console.log(upper);

// Example 3: Cannot change individual characters
word = "cat";
word[0] = "b";
console.log(word);

// Example 4: Multiple operations create multiple strings
text = " HELLO ";
let result = text.trim().toLowerCase();
console.log(text);
console.log(result);

// Example 5: Concatenation creates new strings
let first = "Hello";
let second = " World";
let combined = first + second;
console.log(first);
console.log(combined);


// 4. Case Conversion Methods
// Example 1: Converting to uppercase
let msg = "JavaScript is Fun";
console.log(msg.toUpperCase());

// Example 2: Converting to lowercase
let shout = "STOP YELLING";
console.log(shout.toLowerCase());

// Example 3: Comparing user input (case-insensitive)
let userInput = "YeS";
if (userInput.toLowerCase() === "yes") {
    console.log("User agreed!");
}

// Example 4: Mixed case conversion
let mixed = "HeLLo WoRLd";
console.log(mixed.toLowerCase());
console.log(mixed.toUpperCase());

// Example 5: Working with email addresses
email = "User@EXAMPLE.COM";
console.log(email.toLowerCase());


// 5. String Methods with Arguments - indexOf()
// Example 1: Finding a character
let str = "Hello World";
console.log(str.indexOf("W"));
console.log(str.indexOf("o"));

// Example 2: Finding a substring
let sentence = "I love JavaScript";
console.log(sentence.indexOf("love"));
console.log(sentence.indexOf("Java"));

// Example 3: Character not found
text = "Hello World";
console.log(text.indexOf("z"));

// Example 4: Case sensitivity
word = "JavaScript";
console.log(word.indexOf("java"));
console.log(word.indexOf("Java"));

// Example 5: Checking if substring exists
message = "Welcome to coding";
if (message.indexOf("coding") !== -1) {
    console.log("Found the word coding!");
}


// 6. Method Chaining
// Example 1: Basic chaining
msg = " hello ";
result = msg.trim().toUpperCase();
console.log(result);

// Example 2: Three methods chained
input = " JAVASCRIPT ";
clean = input.trim().toLowerCase().slice(0, 4);
console.log(clean);

// Example 3: Cleaning user input
username = " UserName123 ";
let processed = username.trim().toLowerCase();
console.log(processed);

// Example 4: Complex chaining
text = " Hello World ";
let output = text.trim().toUpperCase().replace("HELLO", "HI");
console.log(output);

// Example 5: Order matters in chaining
word = "javascript";
console.log(word.slice(0, 4).toUpperCase());
console.log(word.toUpperCase().slice(0, 4));


// 7. Slicing Strings
// Example 1: Basic slicing
word = "Mountains";
console.log(word.slice(0, 5));
console.log(word.slice(5));

// Example 2: Extracting middle portion
text = "JavaScript";
console.log(text.slice(4, 10));

// Example 3: Slicing from an index to end
message = "Hello World";
console.log(message.slice(6));

// Example 4: Using negative indices
let lang = "JavaScript";
console.log(lang.slice(-6));
console.log(lang.slice(0, -6));

// Example 5: Getting first and last characters
let name1 = "Alexander";
console.log(name1.slice(0, 1));
console.log(name1.slice(-1));


// 8. Replacing Substrings
// Example 1: Basic replacement
let fruit = "I love apple pie";
console.log(fruit.replace("apple", "cherry"));

// Example 2: Only first occurrence is replaced
text = "I love apple pie and apple juice";
console.log(text.replace("apple", "orange"));

// Example 3: Case sensitivity
message = "Hello hello HELLO";
console.log(message.replace("hello", "hi"));

// Example 4: Replacing spaces
sentence = "Hello World";
console.log(sentence.replace(" ", "-"));

// Example 5: Chaining with replace
str = " javascript ";
result = str.trim().replace("java", "type");
console.log(result);


// 9. Introduction to Arrays
// Example 1: Creating a simple array
let colors = ["red", "green", "blue"];
console.log(colors);

// Example 2: Accessing array elements
let fruits = ["apple", "banana", "mango"];
console.log(fruits[0]);
console.log(fruits[2]);

// Example 3: Arrays with different data types
mixed = ["hello", 42, true, 3.14];
console.log(mixed[1]);
console.log(mixed[3]);

// Example 4: Array length property
let numbers = [10, 20, 30, 40];
console.log(numbers.length);

// Example 5: Accessing last element
let items = ["first", "second", "third", "fourth"];
let lastIndex = items.length - 1;
console.log(items[lastIndex]);


// 10. Arrays are Mutable
// Example 1: Changing an element
fruits = ["mango", "apple", "litchi"];
fruits[0] = "banana";
console.log(fruits);

// Example 2: Modifying multiple elements
numbers = [1, 2, 3, 4];
numbers[0] = 10;
numbers[3] = 40;
console.log(numbers);

// Example 3: Changing last element
colors = ["red", "green", "blue"];
colors[colors.length - 1] = "yellow";
console.log(colors);

// Example 4: Arrays vs Strings mutability
let arr = ["a", "b", "c"];
arr[0] = "z";
console.log(arr);

let str2 = "abc";
str2[0] = "z";
console.log(str2);

// Example 5: Updating based on condition
let scores = [85, 90, 75, 88];
if (scores[2] < 80) {
    scores[2] = 80;
}
console.log(scores);


// 11. Basic Array Methods(End / Start)
// Example 1: Using push()
fruits = ["apple", "banana"];
fruits.push("mango");
console.log(fruits);

// Example 2: Using pop()
colors = ["red", "green", "blue"];
let removed = colors.pop();
console.log(removed);
console.log(colors);

// Example 3: Using unshift()
numbers = [2, 3, 4];
numbers.unshift(1);
console.log(numbers);

// Example 4: Using shift()
items = ["first", "second", "third"];
let firstItem = items.shift();
console.log(firstItem);
console.log(items);

// Example 5: Combining operations
let stack = [1, 2, 3];
stack.push(4);
stack.push(5);
stack.pop();
stack.unshift(0);
console.log(stack);


// 12. Search and Merge Methods
// Example 1: indexOf()
fruits = ["apple", "banana", "mango"];
console.log(fruits.indexOf("banana"));
console.log(fruits.indexOf("grape"));

// Example 2: includes()
colors = ["red", "green", "blue"];
console.log(colors.includes("green"));
console.log(colors.includes("yellow"));

// Example 3: concat()
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
combined = arr1.concat(arr2);
console.log(combined);

// Example 4: reverse()
numbers = [1, 2, 3, 4, 5];
numbers.reverse();
console.log(numbers);

// Example 5: Combining methods
items = ["a", "b", "c"];
let moreItems = ["d", "e"];
let all = items.concat(moreItems);
console.log(all.includes("c"));
console.log(all.indexOf("d"));


// 13. The .splice() Method
// Example 1: Inserting elements
let months = ["Jan", "March", "April"];
months.splice(1, 0, "Feb");
console.log(months);

// Example 2: Removing elements
colors = ["red", "green", "blue", "yellow"];
colors.splice(2, 1);
console.log(colors);

// Example 3: Replacing elements
fruits = ["apple", "banana", "mango"];
fruits.splice(1, 1, "orange");
console.log(fruits);

// Example 4: Removing and adding multiple elements
numbers = [1, 2, 5, 6];
numbers.splice(2, 0, 3, 4);
console.log(numbers);

// Example 5: Removing multiple elements
items = ["a", "b", "c", "d", "e"];
items.splice(1, 3);
console.log(items);


// 14. Array References
// Example 1: Arrays comparison
console.log([1, 2] == [1, 2]);
console.log([1, 2] == [1, 2]);

// Example 2: Copying a reference
arr1 = [1, 2, 3];
arr2 = arr1;
arr2[0] = 99;
console.log(arr1);
console.log(arr2);

// Example 3: Same reference
colors = ["red", "green"];
let palette = colors;
palette.push("blue");
console.log(colors);
console.log(palette);

// Example 4: Comparing references
let a = [1, 2, 3];
let b = a;
console.log(a === b);
let c = [1, 2, 3];
console.log(a === c);

// Example 5: Independent arrays
let originalArr = [1, 2, 3];
let copy = [1, 2, 3];
copy[0] = 99;
console.log(originalArr);
console.log(copy);

// 15. Nested Arrays
// Example 1: Basic nested array
let grid = [[1, 2], [3, 4]];
console.log(grid[0]);
console.log(grid[0][1]);

// Example 2: Tic-tac-toe board
let board = [
    ["X", "O", "X"],
    ["O", "X", "O"],
    ["O", "X", "X"]
];
console.log(board[0][0]);
console.log(board[2][2]);

// Example 3: Student grades
let grades = [
    ["Alice", 85, 90, 92],
    ["Bob", 78, 88, 84],
    ["Charlie", 92, 95, 88]
];
console.log(grades[0][0]);
console.log(grades[1][2]);

// Example 4: Modifying nested arrays
let matrix = [[1, 2], [3, 4]];
matrix[0][1] = 20;
console.log(matrix);

// Example 5: Complex nested structure
let data = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
console.log(data[1][1]);
console.log(data[2][0]);
