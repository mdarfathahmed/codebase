// Section 1: Basic Object Literals
// Question 1: Create an object called car with the following properties:

let car = {
    brand: "Tesla",
    model: "Model 3",
    year: 2024,
    color: "white"
}
console.log(car.brand, car.year);

// Question 2: Create an object called movie with properties:
let movie = {
    title: "Inception",
    director: "Christopher Nolan",
    year: 2010,
    rating: 8.8
}
console.log(movie["director"], movie.rating);
// Section 2: Modifying Objects
// Question 1: Create an object student with:
let student = {
    name: "John",
    age: 20,
    grade: "B"
}
student.grade = "A"
student.city = "Mumbai"
delete student.age
console.log(student);

// Question 2: Create an object product with:
let product = {
    name: "Laptop",
    price: 50000
}
product.price = 45000
product.brand = "Dell"
product.inStock = true
console.log(product);

// Section 3: Nested Objects
// Question 1: Create a nested object called classroom with the following structure:
let classroom = {
    teacher: { name: "Ms. Smith", subject: "Math" },
    student1: { name: "Alice", grade: "A" },
    student2: { name: "Bob", grade: "B+" }
};
console.log(classroom.teacher.name);
console.log(classroom.student1.grade);
console.log(classroom.student2.name);

// Question 2: Create an object company with nested objects:
let company = {
    engineering: { employees: 40, manager: "John" },
    sales: { employees: 25, manager: "Sarah" }
};

console.log(company.engineering.employees);
console.log(company.sales.manager);
company.engineering.employees = 45
console.log(company);

// Section 4: Array of Objects
// Question 1: Create an array called students containing three student objects:
let students = [
    {
        name: "Emma",
        age: 21,
        grade: "A"
    },
    {
        name: "Liam",
        age: 21,
        grade: "B"

    },
    {
        name: "Olivia",
        age: 19,
        grade: "A+"
    }

]

console.log(students[0].name);
console.log(students[1].grade);
console.log(students.length);

// Question 2: Create an array called products with these objects:
let products = [
    {
        id: 101,
        name: "Phone",
        price: 30000
    },
    {
        id: 102,
        name: "Laptop",
        price: 55000
    },
    {
        id: 103,
        name: "Tablet",
        price: 20000
    }
]

console.log(products[1].name);
console.log(products[0].price);
console.log(products[0].name);
products.push({ id: 104, name: "Smartwatch", price: 15000 })
console.log(products.length);

// Section 5: Complex Array of Objects
// Question 1: Create an array posts with social media post objects:

let posts = [
    {
        username: "tech_guru",
        content: "Learning Javascript",
        likes: 150
    },
    {
        username: "code_ninja",
        content: "Arrays are awesome",
        likes: 200
    }
]

console.log(posts[0].content);
console.log(posts[1].likes);
(posts[0].likes = 175);
console.log(posts[0].likes);

// Question 2: Create an array courses containing:
let courses = [
    {
        name: "JavaScript", duration: 40, instructor: "John"
    },
    {
        name: "Python", duration: 35, instructor: "Sarah"
    },
    {
        name: "React", duration: 30, instructor: "Mike"
    }
]

console.log(courses[2].instructor);
console.log(courses[0].duration
);
console.log(courses[2].duration = 32
);
for (let i = 0; i < courses.length; i++) {
    console.log(courses[i].name);
}

// Section 6: Math Object Basics
// Question 1: Use the Math object to:

console.log(Math.PI);
console.log(Math.pow(2, 5));
console.log(Math.abs(-25));

// Question 2: Use Math methods to:
console.log(Math.floor(7.8));
console.log(Math.floor(7.2));
console.log(Math.pow(3, 4));
console.log(Math.abs(-100));

// Section 7: Math.random() Basics
// Question 1: Generate and print:

console.log(Math.random());
console.log(Math.random() * 10);
console.log(Math.random() * 100);

// Question 2: Create variables for:
let ranNum = Math.random()
console.log(ranNum);
ranNum = Math.random() * 5
console.log(ranNum);
ranNum = Math.random() * 20
console.log(ranNum);

// Section 8: Generating Random Integers (1 to 10)
// Question 1: Generate a random integer from 1 to 10 step by step:
console.log(Math.floor(Math.random() * 10) + 1);
console.log(Math.floor(Math.random() * 10) + 1);
console.log(Math.floor(Math.random() * 10) + 1);

// Section 9: Random Integers in Different Ranges
// Question 1: Generate and print:

console.log(Math.floor(Math.random() * 100) + 1);
console.log(Math.floor(Math.random() * 6) + 1);
console.log(Math.floor(Math.random() * 5) + 1);

// Question 2: Generate random numbers for:
let diceRoll = Math.floor(Math.random() * 6) + 1
console.log(diceRoll);
let ranWeek = Math.floor(Math.random() * 7) + 1
let ranMonth = Math.floor(Math.random() * 12) + 1
let ranAge = Math.floor(Math.random() * (25 - 18 + 1)) + 18
console.log(ranAge);

// Section 10: Random Formula Practice
// Question 1: Use the formula Math.floor(Math.random() * (max - min + 1)) + min to generate:
console.log(Math.floor(Math.random() * (10 - 5 + 1)) + 5);
console.log(Math.floor(Math.random() * (100 - 50 + 1)) + 50);
console.log(Math.floor(Math.random() * (1000 - 1 + 1)) + 1);

// Question 2: Generate random numbers for prac=tical scenarios:
let ranScore = Math.floor(Math.random() * (100 - 0 + 1)) + 1
console.log(ranScore);
let ranTemp = Math.floor(Math.random() * (40 - (-10) + 1)) + (-10)
console.log(ranTemp);
let ranPrice = Math.floor(Math.random() * (500 - 100 + 1)) + 100
console.log(ranPrice);

// Section 11: Practical Random Applications
// Question 1: Create an array colors = ["red", "green", "blue", "yellow", "purple"] . Then:
let colors = ["red", "green", "blue", "yellow", "purple"];
let ranColors = Math.floor(Math.random() * colors.length)
console.log(colors[ranColors]);

// Question 2: Create an array foods = ["Pizza", "Burger", "Pasta", "Sushi"] . Then:

let foods = ["Pizza", "Burger", "Pasta", "Sushi"];
let ranFoods = Math.floor(Math.random() * foods.length)
console.log(`Today's special:${foods[ranFoods]}`);

let myFavFood = ["biryani", "chicken fried rice", "Tahari", "Kheer"];
let ranFavFood = Math.floor(Math.random() * myFavFood.length)
console.log(`My favourite food is:${myFavFood[ranFavFood]}`);

// Section 12: Combined Concepts - Objects and Random
// Question 1: Create an array of objects for a dice game:
let players = [
    { name: "Alice", score: 0 },
    { name: "Bob", score: 0 },
    { name: "Charlie", score: 0 }
];

let aliceScore = Math.floor(Math.random() * 6) + 1
let bobScore = Math.floor(Math.random() * 6) + 1
let charlieScore = Math.floor(Math.random() * 6) + 1
console.log(aliceScore);
console.log(bobScore);
console.log(charlieScore);
// Question 2: Create an array of product objects:
products = [
    { name: "Phone", price: 20000, discount: 0 },
    { name: "Laptop", price: 50000, discount: 0 }
];

let ranPhoneDiscount = Math.floor(Math.random() * (20 - 5 + 1)) + 5
let ranLaptopDiscount = Math.floor(Math.random() * (20 - 5 + 1)) + 5
products[0].discount = ranPhoneDiscount + "%"
products[1].discount = ranLaptopDiscount + "%"
console.log(products);

// Section 13: Nested Objects with Random Values
// Question 1: Create a nested object for a game:
let game = {
    player1: { name: "Alice", health: 100, damage: 0 },
    player2: { name: "Bob", health: 100, damage: 0 }
};

let ranPlayer1Damage = Math.floor(Math.random() * (30 - 10 + 1)) + 10
let ranPlayer2Damage = Math.floor(Math.random() * (30 - 10 + 1)) + 10
game.player1.damage = ranPlayer1Damage
game.player2.damage = ranPlayer2Damage
console.log(game);

// Question 2: Create a nested object for weather data:
let weather = {
    monday: { temp: 0, humidity: 0 },
    tuesday: { temp: 0, humidity: 0 }
};
let monTemp = Math.floor(Math.random() * (35 - 20 + 1)) + 20
let monHumi = Math.floor(Math.random() * (80 - 40 + 1)) + 40

let tueTemp = Math.floor(Math.random() * (35 - 20 + 1)) + 20
let tueHumi = Math.floor(Math.random() * (80 - 40 + 1)) + 40

weather.monday.temp = monTemp
weather.monday.humidity = monHumi

weather.tuesday.temp = tueTemp
weather.tuesday.humidity = tueHumi

console.log(weather);

// Section 14: Complex Challenge
// Question 1: Create a student database with array of objects:

students = [
    { name: "Emma", math: 0, science: 0 },
    { name: "Liam", math: 0, science: 0 },
    { name: "Olivia", math: 0, science: 0 }
];

for (i = 0; i < students.length; i++) {
    students[i].math = Math.floor(Math.random() * (100 - 60 + 1)) + 60
}
for (i = 0; i < students.length; i++) {
    students[i].science = Math.floor(Math.random() * (100 - 60 + 1)) + 60
}
console.log(students);
// Question 2: Create a lottery system:
let tickets = []
// let ranTicketNum2 = Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000
// let ranTicketNum3 = Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000
// let ranTicketNum4 = Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000
// let ranTicketNum5 = Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000

// tickets.push(ranTicketNum1, ranTicketNum2, ranTicketNum3, ranTicketNum4, ranTicketNum5)
// console.log(tickets);

for (i = 1; i <= 5; i++) {
    tickets.push(Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000)
}
console.log(tickets);






