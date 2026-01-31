// JavaScript Day 9: Modern Array Methods (Part 1) 
// // the foreach methood
// arr.array.forEach(() => {

// })

// Example 1: Print all elements
let fruits = ["Apple", "Banana", "Mango", "Orange"];
fruits.forEach((fruit) => {
    console.log(fruit);
})
console.log(fruits);

// Example 2: Print with index
let colors = ["Red", "Green", "Blue"];
colors.forEach((color, index) => {
    console.log(`${index}:${color}`);
})

// Example 3: Calculate sum using external variable
let numbers = [10, 20, 30, 40, 50];
let sum = 0
numbers.forEach((num) => {
    sum += num
})
console.log(`Total:${sum}`);

// Example 4: Add formatted prices
let prices = [99, 149, 299, 499];
prices.forEach((price) => {
    console.log(`₹${price}`);
})
//  Example 5: Push to another array
let names = ["alice", "bob", "charlie"];
let upperNames = [];
names.forEach((name) => {
    upperNames.push(name.toUpperCase())
})
console.log(upperNames);

// Example 6: Print multiplication table
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
numbers.forEach((num) => {
    console.log(`4 x ${num} = ${4 * num}`);
})

// Example 7: Working with objects
let students = [
    { name: "Rahul", age: 20 },
    { name: "Priya", age: 22 },
    { name: "Arjun", age: 19 }
];
students.forEach((student) => {
    console.log(`${student.name} is ${student.age} years old`);
})

// 2. The map Method
// let newArray = array.map((element, index, array) => {
//     return transformedElement;
// });

// Example 1: Double all numbers
{
    let numbers = [1, 2, 3, 4, 5, 6]
    let double = numbers.map((num) => num * 2)
    console.log(double);
}
// Example 2: Convert to uppercase
names = ["alice", "bob", "charlie"];
upperNames = names.map((name) => name.toUpperCase())
console.log(upperNames);

// Example 4: Extract object properties
{
    let students = [
        { name: "John", marks: 85 },
        { name: "Sarah", marks: 92 },
        { name: "Mike", marks: 78 }
    ];
    let names = students.map((student) => student.name)
    console.log(names);
}

{
    // Example 5: Add GST to prices
    let prices = [100, 200, 150, 300];
    let pricesWithGST = prices.map((price) => price * 1.18)
    console.log(pricesWithGST);
}
{
    // Example 6: Create full names
    let firstNames = ["Raj", "Priya", "Amit"];
    let lastNames = ["Sharma", "Patel", "Kumar"];
    let fullNames = firstNames.map((firstName, index) => {
        return (`${firstName} ${lastNames[index]}`);
    })
    console.log(fullNames);
}

{
    // Example 7: Format as currency
    let amounts = [100, 250, 500, 1000];
    let formattedCurrency = amounts.map((amount) => `₹${amount}.00`)
    console.log(formattedCurrency);
}

{
    // Example 8: Create HTML elements
    let items = ["Home", "About", "Services", "Contact"];
    let htmlItems = items.map((item) => {
        return `<li>${item}</li>`
    })
    console.log(htmlItems);
}

{
    // Example 9: Temperature conversion
    let celsius = [0, 10, 20, 30, 40];
    let fahrenheit = celsius.map((temp) => { return (temp * 9 / 5) + 32 })
    console.log(fahrenheit);
}
{
    // Example 10: Add index to items
    let fruits = ["Apple", "Banana", "Mango"];
    let numberedList = fruits.map((fruit, index) => {
        return `${index}.${fruit}`
    })
    console.log(numberedList);
}

// {
//     // 3. The filter Method
//     let newArray = array.filter((element, index, array) => {
//         return condition; // must return true or false
//     });
// }
{
    // Example 1: Get even numbers
    let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    let evens = numbers.filter((num) => {
        return num % 2 == 0
    })
    console.log(evens);
}
{
    // Example 3: Get passing grades
    let grades = [45, 78, 89, 34, 92, 56, 67];
    let passing = grades.filter((grade) => {
        return grade >= 50
    })
    console.log(passing);
}
{
    // Example 4: Filter by string length
    let words = ["hi", "hello", "bye", "goodbye", "hey"];
    let longWords = words.filter((word) => {
        return word.length > 3
    })
    console.log(longWords);
}

{
    // Example 5: Get adults only
    let people = [
        { name: "John", age: 17 },
        { name: "Sarah", age: 22 },
        { name: "Mike", age: 15 },
        { name: "Emma", age: 25 },
        { name: "Tom", age: 16 }
    ];
    let adults = people.filter((age) => {
        return age.age >= 18
    })
    console.log(adults);
}
{
    // Example 6: Get names starting with 'A'
    let names = ["Alice", "Bob", "Andrew", "Charlie", "Amanda"];
    let aNames = names.filter((name) => {
        return name[0] === 'A'
    })
    console.log(aNames);
}
{
    // Example 7: Filter affordable items
    let products = [
        { name: "Laptop", price: 50000 },
        { name: "Mouse", price: 500 },
        { name: "Keyboard", price: 1500 },
        { name: "Monitor", price: 15000 }
    ];
    let affordablePrice = products.filter((product) => {
        return product.price <= 2000
    })
    console.log(affordablePrice);
}
{
    // Example 8: Remove specific items
    let cart = ["apple", "banana", "apple", "mango", "apple", "orange"];
    let withoutApples = cart.filter((item) => {
        return item !== "apple"
    })
    console.log(withoutApples);
}
{
    // Example 9: Get positive numbers
    let numbers = [5, -3, 8, -1, 0, 12, -7, 4];
    let positiveNums = numbers.filter((num) => {
        return num > 0
    })
    console.log(positiveNums);
}


{
    // Example 10: Get completed tasks
    let tasks = [
        { task: "Buy milk", done: true },
        { task: "Clean room", done: false },
        { task: "Study", done: true },
        { task: "Exercise", done: false }
    ];
    let completed = tasks.filter((task) => {
        return task.done === true
    })
    console.log(completed);
}

// 4. some and every Methods
{
    // Example 1: Check if all are adults
    let ages = [20, 25, 18, 30, 22];
    let allAdults = ages.every((age) => {
        return age >= 18
    })
    console.log(allAdults);
}
{
    // Example 2: Check if all failed
    let ages = [20, 25, 17, 30, 22];
    let allAdults = ages.every((age) => {
        return age >= 18
    })
    console.log(allAdults);
}
{
    // Example 4: Check if all students passed
    let marks = [78, 85, 92, 67, 89];
    let allPassed = marks.every((marks) => {
        return marks >= 50
    })
    console.log(allPassed);
}
{
    // Example 5: Check if all products are in stock
    let products = [
        { name: "Laptop", inStock: true },
        { name: "Mouse", inStock: true },
        { name: "Keyboard", inStock: false }
    ]
    let inStock = products.every((product) => {
        return product.inStock === true
    })
    console.log(inStock);
}

// 4.2 The some Method

// Example 1: Check if any teenager exists
{
    let ages = [20, 25, 17, 30, 22];
    let hasTeenager = ages.some((age) => {
        return age <= 17
    })
    console.log(hasTeenager);
}

{
    // Example 2: Check if any negative number
    let numbers = [5, 10, -3, 20, 15];
    let hasNegative = numbers.some((num) => {
        return num < 0
    })
    console.log(hasNegative);
}
{
    // Example 3: Check if any student failed
    let marks = [78, 85, 92, 45, 89];
    let anyoneFailed = marks.some((marks) => {
        return marks < 50
    })
    console.log(anyoneFailed);
}
{
    // Example 4: Check if any product is cheap
    let prices = [1500, 2000, 450, 3000];
    let hasCheapItem = prices.some((price) => {
        return price < 500
    })
    console.log(hasCheapItem);
}
// Example 5: Check if any task is incomplete
{
    let tasks = [
        { task: "Buy milk", done: true },
        { task: "Clean room", done: false },
        { task: "Study", done: true }
    ];
    let hasIncomplete = tasks.some((item) => { return item.done })
    console.log(hasIncomplete);
}
{
    //     4.3 Comparing some and every
    //     Side - by - side Examples
    //     Example 1: Age checking
    let ages = [20, 25, 18, 30, 22];
    let allAdults = ages.every((age) => {
        return age >= 18
    })
    console.log(allAdults);
    // atleast 1
    let someAdults = ages.some((age) => {
        return age >= 18
    })
    console.log(someAdults);
}


{
    //     Problem 1 (forEach)
    // Create an array of 5 cities. Use forEach to print "I want to visit [city name]" for each city.
    let cities = ["Mumbai", "Hyderabad", "Bangalore", "Ahmedabad", "Delhi", "Chennai"]
    cities.forEach((city) => {
        console.log(`i want to visit ${city}`);
    })
}
{
    //     Problem 2 (map)
    // Create an array of 5 numbers. Use map to create a new array where each number is increased by 100.
    let numbers = [1, 2, 3, 4, 5, 6, 7, 8]
    let newNums = numbers.map((num) => {
        return num + 100
    })
    console.log(newNums);
}

{
    //     Problem 3 (filter)
    // Create an array of numbers from 1 to 20. Use filter to get only numbers divisible by 3.
    let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
    let three_divisible = numbers.filter((number) => {
        if (number % 3 === 0) {
            return number
        }
    })
    console.log(three_divisible);
}

{
    //     Problem 4 (map + objects)
    // Create an array of student objects with name and marks . Use map to create a new array of objects that
    // includes a grade property (A for >= 90, B for >= 75, C for >= 50, F for < 50).
    let students = [
        { name: "John", marks: 85 },
        { name: "Sarah", marks: 92 },
        { name: "Mike", marks: 45 },
        { name: "Emma", marks: 78 }
    ];
    let grades = students.map((student) => {
        let grade
        if (student.marks >= 90) {
            grade = 'A'
        }
        else if (student.marks >= 75) {
            grade = 'B'
        }
        else if (student.marks >= 50) {
            grade = 'C'
        }
        else {
            grade = 'F'
        }
        return { ...student, grade }
    })
    console.log(grades);
}


{
    //     Problem 5 (filter + objects)
    // Create an array of products with name and price . Use filter to get products priced between ₹500 and ₹2000.
    let products = [
        { name: "Laptop", price: 50000 },
        { name: "Mouse", price: 500 },
        { name: "Keyboard", price: 1500 },
        { name: "Monitor", price: 15000 },
        { name: "Headphones", price: 1200 }
    ];
    let productPrice = products.filter((product) => {
        return product.price >= 500 && product.price <= 2000
    })
    console.log(productPrice);
}

{
    //     Problem 6(every)
    // Create an array of 5 numbers.Check if all numbers are greater than 10.
    let numbers = [12, 15, 20, 25, 30]
    numbers.every((number) => {
        console.log(number >= 10);
    })
}
{
    //     Problem 7 (some)
    // Create an array of words. Check if any word contains the letter 'z'
    let words = ["apple", "banana", "grape", "orange", "kiwi", "zebra"]
    words.some((word) => {
        word === 'z'
    })
}

{
    //     Problem 8 (Combining methods)
    // Create an array of numbers. First filter out odd numbers, then use map to square the remaining even numbers.
    let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    let odd_numbers = numbers.filter((num) => {
        if (num % 2 === 1) {
            return num
        }
    })
    console.log(odd_numbers);
    let evenSquares = numbers.filter((num) => {
        return num % 2 === 0
    }).map((num) => {
        return num * num
    })
    console.log(evenSquares);
}