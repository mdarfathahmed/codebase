// DOM is a document object model is an entry point to the dom that represents our html page as a tree like structure with this we cna manipulate our web page and it is use to add dynamic interactivity in the web page
console.log(document);

// 2. The document Object
// The document object is your entry point to the DOM. It represents the entire webpage and gives you access to
// everything on it.

// 3. Selecting Elements by ID
// document.getElementById("id_name")

// Example 1: Select the Main Image
let mainImg = document.getElementById("mainImg")
console.log(mainImg);

// Example 2: Select the Heading
let heading = document.getElementById("heading")
console.log(heading);

// Example 3: Check if Element Exists
let element = document.getElementById("element")
console.log(element);

// 4. Selecting Elements by Class Name
document.getElementsByClassName("className")

// Example 1: Select All Small Images
let oldImg = document.getElementsByClassName("oldImg")
console.log(oldImg);

// Example 2: Access Individual Elements
console.log(oldImg[1]);

// Example 3: Loop Through the Collection
for (i = 0; i <= oldImg.length; i++) {
    console.log(oldImg[i]);
}

// Example 4: Select Box Links
let boxLink = document.getElementsByClassName("boxLink")
console.log(boxLink);


let p = document.getElementsByTagName("p")
console.log(p);
console.log(p.length);

// Example 3: Select All Links
// Example 1: Select All Paragraphs
let a = document.getElementsByTagName("a")
console.log(a);

// Example 4: Select All Images
let img = document.getElementsByTagName("img")
console.log(img);

// // 6. Query Selectors (The Modern Way!)
// Use # for IDs: #mainImg
// Use . for classes: .oldImg
// Use tag names directly: p , h1 , div
let head = document.querySelector("heading")
console.log(heading);

let odlImg1 = document.querySelector("img")
console.log(odlImg1);


// Example 3: Select All Elements with querySelectorAll
let allOldImages = document.querySelectorAll(".oldImg");
console.log(allOldImages);

// Example 4: Select by Tag
let firstParagraph = document.querySelector("p");
console.log(firstParagraph);

// Example 5: Complex Selectors (Links Inside a Specific Div)
let boxLinks = document.querySelectorAll("div a")
console.log(boxLink);

// 8. innerText

// let p1 = document.getElementsByTagName("p")
// for (i = 0; i <= p1.length; i++) {
//     p1[i].innerText = `paragraph${i}`
// }

// Example 2: Change Heading Text
let p1 = document.querySelector("p")
console.log(p1.innerText);


// 9. textContent
let para = document.querySelector("p")
console.log(para.textContent);
// Example 2: Change Text Content
// let h1 =document.querySelector("heading")
// h1.textContent = "Welcome to the world of javascript"

// 10. innerHTML
// Example 1: See the HTML Structure
let Paragraph = document.querySelector("p")
console.log(Paragraph.innerHTML);

// Example 2: Add HTML Tags
// Example 3: Add Complex HTML
let heading1 = document.querySelector("#heading");
heading1.innerHTML = `<b><span style='color:red;'>The Solar System</span></b>`
console.log(heading);



