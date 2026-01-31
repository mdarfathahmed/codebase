// JavaScript Day 9.2: Advanced Array Methods & ES6 Features
// 1. The reduce Method
// let result = array.reduce((accumulator, currentElement) => {
//     // return updated accumulator
// }, initialValue);

// Example 1: Sum of all numbers
{
    let numbers = [1, 2, 3, 4, 5];
    let sum = numbers.reduce((sum, curr) => {
        return sum + curr
    }, 0)
    console.log(sum);
}

// Example 2: Product of all numbers
{
    let numbers = [2, 3, 4, 5];
    let product = numbers.reduce((product, curr) => {
        return product * curr
    }, 1)
    console.log(product);
}
// Example 3: Calculate total price
{
    let cart = [
        { item: "Shirt", price: 500 },
        { item: "Shoes", price: 1200 },
        { item: "Hat", price: 300 }
    ];
    let totalPrice = cart.reduce((price, curr) => {
        return price + curr.price
    }, 0)
    console.log(totalPrice);
}

// Example 4: Count occurrences
{
    let fruits = ["apple", "banana", "apple", "mango", "apple", "banana"];
    let counter = fruits.reduce((count, fruit) => {
        count[fruit] = (count[fruit] || 0) + 1
        return count
    }, {})
    console.log(counter);
}

// Example 5: Flatten nested arrays
{
    let nested = [[1, 2], [3, 4], [5, 6]];
    let flattened = nested.reduce((acc, curr) => {
        return acc.concat(curr)
    }, [])
    console.log(flattened);
}
// Example 6: Find longest word
{
    let words = ["hi", "hello", "hey", "goodbye"];
    let longestWord = words.reduce((acc, curr) => {
        return acc.length > curr.length ? acc : curr
    })
    console.log(longestWord);
}

// Example 7: Group by category
{

}

// Example 8: Calculate average
{
    let scores = [85, 90, 78, 92, 88];
    let sum = scores.reduce((acc, curr) => {
        return (acc + curr)
    }, 0)
    console.log(sum / scores.length);
}

// 2. Finding Maximum in Array
{
    let numbers = [45, 78, 23, 89, 34, 12];
    let max = numbers.reduce((max, curr) => {
        return max > curr ? max : curr
    })
    console.log(max);
}
// Example 2: Find maximum with initial value
{
    let numbers = [45, 78, 23, 89, 34, 12];
    let max = numbers.reduce((max, curr) => {
        return max > curr ? max : curr
    }, numbers[0])
    console.log(max);
}

// Example 3: Find minimum number
{
    let numbers = [45, 78, 23, 89, 34, 12];
    let max = numbers.reduce((max, curr) => {
        return max < curr ? max : curr
    })
    console.log(max);
}

// Example 4: Find highest price
{
    let products = [
        { name: "Laptop", price: 50000 },
        { name: "Mouse", price: 500 },
        { name: "Monitor", price: 15000 }
    ];
    let highestPrice = products.reduce((maxprice, curr) => {
        return curr.price > maxprice ? curr.price : maxprice
    }, 0)
    console.log(highestPrice);
}

// Example 5: Find student with highest marks
{
    let students = [
        { name: "Rahul", marks: 85 },
        { name: "Priya", marks: 92 },
        { name: "Arjun", marks: 78 }
    ];
    let highestMarks = students.reduce((acc, mark) => {
        return mark.marks > acc ? mark.marks : acc
    }, 0)
    console.log(highestMarks);
}

// 3. Default Parameters

{
    // Example 1: Simple greeting
    function greet(name = "user") {
        console.log(`Hello ${name}`);
    }
    greet("Chitti robo")
}

// Example 2: Calculate with tax
{
    function calculateTotal(price, taxRate = 0.18) {
        return price + (price * taxRate);
    }
    console.log(calculateTotal(1000));
    console.log(calculateTotal(1000, 0.10));
}

// Example 3: Multiple defaults
{
    function createUser(name, age = 18, country = "India") {
        return { name, age, country }
    }
    console.log(createUser("Arfath"));
}
// Example 4: Power function
{
    function power(base, exponent = 2) {
        return base ** exponent;
    }
    console.log(power(2));
    console.log(power(2, 4));
}
// Example 5: Calculate discount
{
    function applyDiscount(price, discount = 10) {
        return price - (price * discount / 100);
    }
    console.log(applyDiscount(200));
    console.log(applyDiscount(200, 20));
}

// Example 6: Array slice with defaults
{
    function getElem(arr, start = 0, end = arr.length) {
        return arr.slice(start, end)
    }
    let numbers = [1, 2, 3, 4, 5]
    console.log(getElem(numbers));
    console.log(getElem(numbers, 2));
    console.log(getElem(numbers, 1, 3));
}
// Example 7: Using expressions as defaults
{
    function multiply(a, b = a * 2) {
        return a * b
    }
    console.log(multiply(5));
    console.log(multiply(3, 4));
}

// 4. Spread Operator ( ... )
// 5. Spread with Array Literals
// Example 1: Copy an array
{
    let original = [1, 2, 3, 4];
    let copyArr = [...original]
    console.log(copyArr);
}
// Example 2: Merge two arrays
{
    let arr1 = [1, 2, 3];
    let arr2 = [4, 5, 6];
    let mergeArr = [...arr1, ...arr2]
    console.log(mergeArr);
}
// Example 3: Add elements while copying
{
    let numbers = [2, 3, 4];
    let copyElem = [1, ...numbers, 5, 6]
    console.log(copyElem);
}

// Example 4: Combine multiple arrays
{
    let fruits = ["apple", "banana"];
    let vegetables = ["carrot", "potato"];
    let dairy = ["milk", "cheese"];
    let grocery = [...fruits, ...vegetables, ...dairy]
    console.log(grocery);
}
// 
{
    let word = "HELLO";
    let letters = [...word]
    console.log(letters);
}

// Example 6: Insert in middle
{
    let start = [1, 2];
    let end = [5, 6];
    let middle = [3, 4];
    let complete = [...start, ...middle, ...end]
    console.log(complete);
}

// Example 7: Pass array elements as function arguments
{
    function sum(a, b, c) {
        return a + b + c
    }
    let numbers = [1, 2, 3]
    console.log(...numbers);
    console.log(sum(...numbers));
}

// Example 8: Find max in array
{
    let numbers = [45, 78, 23, 89, 34];
    let max = Math.max(...numbers)
    console.log(max);
}
// 6. Spread with Object Literals
{
    let original = { name: "John", age: 25 };
    let copyObj = { ...original }
    console.log(copyObj);
}
// Example 2: Add new properties
{
    let user = { name: "Alice", age: 22 };
    let updatedUser = { ...user, city: "Mumbai" }
    console.log(updatedUser);
}

// Example 3: Override properties
{
    let user = {
        name: "Tony Stark",
        email: "tony@stark.com",
        age: 45
    };
    let updatedObj = { ...user, email: "steve@rogers.com", city: "jersey", age: 80 }
    console.log(updatedObj);
}

// Example 4: Merge multiple objects
{
    let personal = { name: "Rahul", age: 25 };
    let contact = { email: "rahul@email.com", phone: "9876543210" };
    let address = { city: "Delhi", country: "India" };
    let merge = { ...personal, ...contact, ...address }
    console.log(merge);
}
// Example 5: Update nested object (shallow copy issue)
{
    let user = {
        name: "John",
        address: { city: "Mumbai", pin: 400001 }
    }
    let updated = { ...user, name: "tony", city: "New York", }
    console.log(updated);
}
// Example 6: Add computed properties
{
    let product = { name: "Laptop", price: 50000 };
    let withTax = { ...product, tax: product.price * 0.2, total: product.price * 0.3 }
    console.log(withTax);
}
// 7. Rest Operator ( ... )
{
    // Example 1: Collect all arguments
    function sum(...numbers) {
        return numbers.reduce((num, curr) => num + curr)
    }
    console.log(sum(1, 2, 3, 4));
}
// Example 2: First and rest
{
    function announce(winner, ...others) {
        console.log(`Winners:${winner}`);
        console.log(`Others:${others}`);
    }
    announce("Arfath", "Bob", "Alice", "David")
}

// Example 3: Multiple fixed parameters + rest
{
    function createTeam(captain, viceCaptain, ...players) {
        return { captain, viceCaptain, players }
    }
    console.log(createTeam("Dhoni", "Rohit", "Virat", "Hardik", "Bumrah"));
}

// Example 4: Calculate average
{
    function average(...numbers) {
        let sum = numbers.reduce((num, curr) => {
            return num + curr
        }, 0)
        return sum / numbers.length
    }
    console.log(average(10, 20, 30));
}
// Example 5: Filter and collect
{
    function getEvens(...numbers) {
        return numbers.filter((num) => { return num % 2 === 0 })
    }
    console.log(getEvens(1, 2, 3, 4, 5, 6));
}
// Example 6: Multiply all by a factor
{
    function multiplyAll(factor, ...numbers) {
        return numbers.map((product) => {
            return product * factor
        })
    }
    console.log(multiplyAll(2, 1, 2, 3, 4));
}
// Example 7: Combine first, last, and middle
{
    function describePodium(first, second, ...others) {
        console.log(`Gold: ${first}`);
        console.log(`Silver: ${second}`);
        console.log(`Others: ${others.join(", ")}`);
    }
    describePodium("India", "Australia", "England", "Pakistan", "South Africa");
}
// 8. Spread vs Rest Comparison

{
    // spread operator
    let arr = [1, 2, 3];
    console.log(...arr);
    // rest operator
    function collect(...item) {
        console.log(item);
    }
    collect(1, 2, 3, 4, 5, 6, 7)
}
// 9. Array Destructuring
{
    // syntax
    // let [variable1, variable2,....] = array;
}
// Example 1: Basic destructuring
{
    let colors = ["Red", "Green", "Blue"];
    let [first, second, third] = colors
    console.log(first);
    console.log(second);
    console.log(third);
}

// Example 2: Partial destructuring
{
    let numbers = [1, 2, 3, 4, 5, 6, 7]
    let [first, second,] = numbers
    console.log(first);
    console.log(second);
}
// Example 3: Skip elements\
{
    let numbers = [10, 20, 30, 40, 50, 60, 70]
    let [first, , , fourth, , , seventh] = numbers
    console.log(first);
    console.log(fourth);
    console.log(seventh);
}

// Example 4: Swap variables
{
    let a = 5;
    let b = 10;
    [a, b] = [b, a]
    console.log(a);
    console.log(b);
}
// Example 5: With default values
{
    let [a = 1, b = 2, c = 40] = [10, 20]
    console.log(a);
    console.log(b);
    console.log(c);
}
// Example 6: Rest in destructuring
{
    let numbers = [1, 2, 3, 4, 5];
    let [first, second, ...others] = numbers
    console.log(first);
    console.log(second);
    console.log(others);
}
// Example 7: Nested array destructuring
{
    let numbers = [1, [2, 3], [4, [5, 6]]]
    let [a, [b, c], [d, [e, f]]] = numbers
    console.log(a);
    console.log(b);
    console.log(c);
    console.log(d);
    console.log(e);
    console.log(f);
}

// Example 8: Function return destructuring
{
    function getScores() {
        return [66, 85, 90]
    }
    let [lowest, middle, highest] = getScores()
    console.log(lowest);
    console.log(middle);
    console.log(highest)
}
// 10. Object Destructuring
{
    // syntax
    // let { property1, property2 } = object;
    // let { property: newName } = object; // Renaming
}

// Example 1: Basic object destructuring
{
    let student = {
        name: "Rahul",
        age: 20,
        grade: "A"
    };
    let { name, age, grade } = student
    console.log(name);
    console.log(age);
    console.log(grade);
}
// Example 2: Order doesn't matter
{
    let user = { name: "Alice", age: 25, city: "Mumbai" };
    let { city, age, name } = user
    console.log(city);
    console.log(age);
    console.log(name);
}
// Example 3: Renaming variables
{
    let user = {
        username: "karan123",
        email: "karan@email.com"
    };
    let { username: id, email: mail } = user
    console.log(id);
    console.log(mail);
}

// Example 4: Default values
{
    let settings = { theme: "dark" };
    let { theme, language = "ENglish", notification = true } = settings
    console.log(theme);
    console.log(language);
    console.log(notification);
}
// Example 5: Renaming + Default values
{
    let product = { name: "Laptop", price: 50000 };
    let { name: productName, price: productPrice, discount = 0 } = product
    console.log(productName);
    console.log(productPrice);
    console.log(discount);
}
// Example 6: Nested object destructuring
{
    let person = {
        name: "John",
        address: {
            city: "Mumbai",
            pin: 400001,
            country: "India"
        }
    };
    let { name, address: { city, pin } } = person
    console.log(name);
    console.log(city);
    console.log(pin);
}

// Example 7: Function parameter destructuring
{
    function displayUser({ name, age, email, city = "Mumbai" }) {
        console.log(`${name} is ${age} years old and mail id is ${email} and lives in ${city}`);
    }
    displayUser({ name: "Arfath", age: 24, email: "email.com", city: "Hyderabad" })
}
// Example 8: Rest with object destructuring
{
    let user = {
        name: "Alice",
        age: 25,
        email: "alice@email.com",
        phone: "9876543210",
        city: "Mumbai"
    };
    let { name, age, email, ...contact } = user
    console.log(name);
    console.log(age);
    console.log(email);
    console.log(contact);
}
// Example 9: Destructuring in loops
{
    let students = [
        { name: "Rahul", marks: 85 },
        { name: "Priya", marks: 92 },
        { name: "Arjun", marks: 78 }
    ];
    students.forEach(({ name, marks }) => {
        console.log(`${name} scored ${marks}`);
    })
}

// Example 10: API response destructuring
{
    let apiResponse = {
        status: "success",
        data: {
            user: "john_doe",
            posts: 150,
            followers: 1200
        },
        timestamp: "2024-01-15"
    };
    let { status, data: { user, posts }, timestamp } = apiResponse
    console.log(status);
    console.log(user);
    console.log(posts);
    console.log(timestamp);
}
// Problem 1 (reduce)
// Create an array of 10 numbers. Use reduce to find the sum of all even numbers.
{
    let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    let sum = numbers.reduce((sum, num) => {
        return sum + num
    })
    console.log(sum);
}
// Problem 2 (reduce - max)
// Create an array of product objects with name and price . Use reduce to find the most expensive product.
{
    let products = [
        { name: "Product A", price: 100 },
        { name: "Product B", price: 250 },
        { name: "Product C", price: 150 }
    ];
    let expensiveProduct = products.reduce((product, curr) => {
        return curr.price > product.price ? curr : product
    })
    console.log(expensiveProduct);
}

// Problem 3 (Default Parameters)
// Write a function calculateArea(length, width = length) that calculates area. If width is not provided, assume it's a
// squar
{
    function calculateArea(length, width = length) {
        console.log(length * width);
    }
    calculateArea(3, 5)
}

// Problem 4 (Spread - Arrays)
// Create three arrays: fruits , vegetables , dairy . Merge them into one groceries array using spread.
{
    let fruits = ["apple", "banana"];
    let vegetables = ["carrot", "potato"];
    let dairy = ["milk", "cheese"];
    let groceries = [...fruits, ...vegetables, ...dairy]
    console.log(groceries);
}

// Problem 5 (Spread - Objects)
// Create a user object with name and email. Create a new object fullProfile that spreads user and adds age ,
// city , and country .
{
    let user = {
        name: "ALice",
        email: "Alice@gmail.com"
    }
    let fullProfile = {
        ...user,
        age: 24,
        city: "Mumbai",
        country: "India"
    }
    console.log(fullProfile);
}

// Problem 6 (Rest)
// Write a function findMax(...numbers) that accepts any number of arguments and returns the maximum using/

{
    function findMax(...numbers) {
        return numbers.reduce((max, curr) => {
            return max > curr ? max : curr
        })
    }
    console.log(findMax(1, 2, 4, 50, 100, -200));
}
// Problem 7 (Array Destructuring)
// Create an array of 5 colors. Use destructuring to get the first, third, and last colors, skipping the others.
{
    let colors = ["Red", "Green", "Blue", "Yellow", "Purple"];
    let [first, , third, , last] = colors
    console.log(first);
    console.log(third);
    console.log(last);
}

// Problem 8 (Object Destructuring)
// Create a book object with title, author, year, and pages. Use destructuring to extract title and author, renaming
// author to "writtenBy".
{
    let book = {
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        year: 1925,
        pages: 218
    }
    let { title, author: writtenBy } = book
    console.log(title, writtenBy);
}

// Problem 9 (Combining Concepts)
// Create an array of student objects. Use map to extract names, then use destructuring to get the first three
// names.
{
    let students = [
        { name: "Rahul", age: 20 },
        { name: "Priya", age: 22 },
        { name: "Arjun", age: 19 },
        { name: "Sneha", age: 21 }
    ];
    let name = students.map((student) => {
        return student.name
    })
    console.log(name);
    let [first, second, third] = name
    console.log(first, second, third);
}

// Problem 10 (Advanced)
// Write a function that accepts a student object and uses destructuring in the parameter to extract name , marks ,
// and provide a default value of "Not Given" for email .

{
    function studentDetails({ name, marks, email = "Not Given" }) {
        return { name, marks, email }
    }
    console.log(studentDetails({ name: "arfath", marks: 44, email: "arfath@gmail.com" }));
}

let numbers = [1, 2, 3, 14, 24];
let evenSum = numbers.filter((num) => {
    return num % 2 === 0
}).reduce((sum, num) => {
    return sum + num
}, 0)
console.log(evenSum);


