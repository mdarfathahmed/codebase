// //promises is an object
// const resolveButton = document.querySelector("button")
// const rejectButton = document.querySelector("#reject")

// const p = new Promise((resolve, reject) => {
//     resolveButton.addEventListener("click", () => {
//         resolve("Promise Resolved")
//     })
//     rejectButton.addEventListener("click", () => {
//         reject("Promise Rejected")
//     })
// })
// console.log(p);

// p.then((message) => {
//     console.log(message);
// }).catch((err) => {
//     console.log("rejected", err);
// }).finally(() => {
//     console.log("Finally");
// })


// function registerUser(username) {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log("User registered successfully");
//             resolve(username)
//         }, 3000);
//     })
// }

// function sendEmailVerification(username) {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log("Email sent to", username);
//             resolve(username)
//         });
//     })
// }
// function dataBaseUpdated(username) {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log("Database updated successfully");
//             resolve(username)
//         });
//     })
// }

// registerUser("arfath")
//     .then(sendEmailVerification)
//     .then(dataBaseUpdated)
//     .then((username) => { console.log(username); })
// // function calculate(a, b, callback) {
// //     return callback(a, b)
// // }


// // function multipy(a, b) {
// //     return a * b
// // }
// // console.log(calculate(2, 3, multipy));

// let player = document.querySelector("#player");
// console.log("Step 1: Starting the program");
// console.log("Step 2: Doing some work");
// console.log("Step 3: Finishing up");

// //java sccript is a single threaded language that means it runs the code line by line
// //it's behaviour is synchronous that means it executes the code line by line and it waits for the code to be executed and next line of code will be executed.


// console.log("After the long calculation");

// // 3. I/O Bound vs. CPU Bound Tasks
// // CPU Bound Tasks


// // CPU Bound - The processor is working hard
// function fibonacci(n) {
//     if (n <= 1) return n
//     return fibonacci(n - 1) + fibonacci(n - 2);
// }
// console.log("Calculating...");
// let result = fibonacci(40); // This will take several seconds
// console.log("Result:", result);
// console.log("Done!");
// // During the calculation, JavaScript is BLOCKED
// // Your webpage will freeze


// // I/O Bound Tasks
// {
//     fetch("https://api.example.com/data")
//         .then((res) => { res.json() })
//         .then((data) => { console.log(data); })
//         .catch((err) => { console.log(err); })
// }

// // 4. setTimeout: Your First Async Function
// console.log("1.starting");

// setTimeout(() => {
//     console.log("2.This runs after 2 seconds");
// }, 2000);

// console.log("3.ending");


// // Multiple Timers
// console.log("Open cgc portal..");
// setTimeout(() => {
//     console.log("door unlocked");
// }, 1000);

// setTimeout(() => {
//     console.log("lights turned on");
// }, 2000);

// setTimeout(() => {
//     console.log("fans turned on");
// }, 3000);

// setTimeout(() => {
//     console.log("classes started");
// }, 4000);

// console.log("Portal structure ready");

// function submitForm() {
//     console.log("submitting form");

//     setTimeout(() => {
//         console.log("Form submitted successfully");
//         console.log("redirecting to dashboard...");
//     }, 1200);
//     console.log("Please wait...");
// }

// submitForm()

// callback function
// function greet(name, callback) {
//     console.log(`Hello ${name}`);
//     callback()
// }

// function sayGoodBye() {
//     console.log("GoodBye!..");
// }
// greet("Arfath", sayGoodBye)

// Callbacks with Asynchronous Operations
function fetchStudent(studentId, callback) {
    console.log("Fetching..", studentId);

    setTimeout(() => {
        let studentData = {
            id: studentId,
            name: "k",
            course: "Computer science"
        }

        console.log("Data fetched successfully..");
        callback(studentData)
    }, 2000);
}

function displayStudent(data) {
    console.log("Displaying student...");
    console.log("Name:", data.name);
    console.log("Name:", data.course);
}

// fetchStudent(101, displayStudent)
function serviceVehicle(carModel, callback) {
    console.log(`Received,${carModel},for service`);
    console.log("Customer can leave now");

    setTimeout(() => {
        console.log("service complete");
        callback()
    }, 3000);
}

function customerCallback() {
    console.log("Calling");
    console.log("picked up call");
    console.log("your car is ready..");
}

// serviceVehicle("Honda shine", customerCallback)


// 6. Callback Hell(The Pyramid of Doom)

function changeColor(color, delay, callback) {
    setTimeout(() => {
        document.body.style.backgroundColor = color;
        if (callback) callback();
    }, delay);
}

// changeColor("orange", 1000, () => {
//     changeColor("white", 1000, () => {
//         changeColor("green", 1000, () => {
//             changeColor("blue", 1000, () => {
//                 changeColor("yellow", 1000, () => {
//                     console.log("All colors done....");
//                     document.body.style.backgroundColor = "white"
//                 })
//             })
//         })
//     })
// })


// A More Complex Example: User Registration Flow
{
    function registerUser(username, callback) {
        setTimeout(() => {
            console.log("User registered", username);
            callback()
        }, 1000);
    }
    function sendEmailVerification(callback) {
        setTimeout(() => {
            console.log("verification email sent");
            callback()
        }, 1000);
    }
    function updateDatabase(callback) {
        setTimeout(() => {
            console.log("database updated");
            callback()
        }, 1000);
    }
    function sendWelcomeSMS(callback) {
        setTimeout(() => {
            console.log("welcome SMS sent");
            callback()
        }, 1000);
    }
    // registerUser("Arfath", () => {
    //     sendEmailVerification(() => {
    //         updateDatabase(() => {
    //             sendWelcomeSMS(() => {
    //                 console.log("Registration successfully completed");
    //             })
    //         })
    //     })
    // })
}

{
    // the above code is a callback hell to overcome this we make use of promises,is a cleaner way to understand,readability and debug the code easily
    // Promises...
    // Creating a Promise
    let myPromise = new Promise((resolve, reject) => {
        let success = true
        if (success) {
            resolve("Operation successful")//fulfill the promise
        }
        else {
            reject("Operation failed")//reject the promise
        }
    })
}
// Basic Promise Example
{
    let internetSpeed = "fast";
    let downloadFile = new Promise((resolve, reject) => {
        console.log("Download started...");

        setTimeout(() => {
            if (internetSpeed === "fast") {
                resolve("File downloaded successfully!");
            } else {
                reject("Download failed: Slow internet");
            }
        }, 2000);
    });
    console.log("Download initiated");
    console.log(downloadFile); // Promise { <pending> }
}
{
    async function saveToDataBase(data) {
        return new Promise((resolve, reject) => {
            console.log("saving to database");
            setTimeout(() => {
                let isDataBaseAvailable = false
                if (isDataBaseAvailable) {
                    resolve(
                        {
                            message: "Data saved...",
                            id: 1245,
                            timestamp: new Date(),
                            data: data
                        }
                    )
                }
                else {
                    reject("Database connection failed")
                }
            }, 1500);
        }).catch((err) => { console.log(err); })
    }
    let savePromise = saveToDataBase({ name: "John", age: 25 })
    console.log(savePromise);
}

// 8. Consuming Promises: .then() and .catch()

{
    // The .then() Method is called when a promise is resolved
    let promise = new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("success....")
            reject("failed....")
        }, 1000);
    })
    promise.then(message => console.log(message))
        .catch((message) => { console.log(message); })
}
{
    // .catch is called when a promise is rejected
    let promise = new Promise((resolve, reject) => {
        setTimeout(() => {
            reject("failed....")
        }, 1000);
    })
    promise.then(message => console.log(message))
        .catch((message) => { console.log(message); })
}
{
    let loginStatus = true
    let loginPromise = new Promise((resolve, reject) => {
        setTimeout(() => {
            if (loginStatus === true) {
                resolve("Login successful")
            }
            else {
                reject("Login failed")
            }
        }, 2000);
    })
    loginPromise.then((message) => {
        console.log(message);
    }).catch((err) => {
        console.log(err); console.log("Please try again.");
    })
}
// Real API Example


