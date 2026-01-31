// 1. Manipulating Attributes


// Example 1: Get the ID of an element
let img = document.querySelector("img")
console.log(img);
let idName = img.getAttribute('id')
console.log(idName);

// Example 2: Change the ID
let setIdName = document.querySelector("img")
setIdName.setAttribute('id', 'samsung')
console.log(setIdName);

// Example 3: Change the image source
img = document.querySelector("img")
img.setAttribute("src", "animals-10008941_1920.jpg")
img.width = "200"

// Example 4: Get and change a link's href
let link = document.querySelector("a")
console.log(link.getAttribute("href"));
link.setAttribute("href", "www.facebook.com")
console.log(link.getAttribute("href"));

// Check if an attribute exists
let heading = document.querySelector("h1")
let headingId = heading.getAttribute("id")
console.log(headingId);

{// 2. Manipulating Style (Inline)
    let heading = document.querySelector("h1")
    heading.style.color = "green"
    heading.style.backgroundColor = "red"
    // heading.style.display = "inline-block"
    heading.style.fontSize = "20px"
}


// Example 4: Change image size
img.style.width = "500px"
img.style.borderRadius = "10px"

// Example 5: Hide an element
img.style.display = "none"

// 3. The classList Property
// classList.add(className) - Add a class
// classList.remove(className) - Remove a class
// classList.contains(className) - Check if class exists (returns true/false)
// classList.toggle(className) - Add if missing, remove if present

let p = document.createElement("p")
document.body.append(p)
p.innerHTML = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus blanditiis id porro, nemo similique pariatur veritatis in tempore eum doloremque alias optio quibusdam vero, velit voluptatibus ratione? Earum, atque molestias."
p.classList.add("paraglider")
console.log(p.getAttribute("class", "paraglider"));

// Example 2: Remove a class
console.log(p.classList.remove("paraglider"));
console.log(p.classList.contains("paraglider"));

// Example 4: Toggle a class
let btn = document.createElement("button")
let body = document.body
document.body.append(btn)
btn.innerText = "Click"
btn.addEventListener("click", () => {
    body.classList.toggle("highlight")
})

// 6. insertAdjacentElement Positions
// Example 1: Add before an element
// 7. Removing Elements from the Page
// Methods:
// element.remove() - Removes the element itself(Modern way)
// parent.removeChild(child) - Removes a specific child(Old way)
// Examples:
// Example 1: Remove an element(Modern)
// Example 2: Remove using parent (Old way)
// Example 3: Remove all images with a class
//     Example 4: Remove on button click
let arrow = document.createElement('span');
arrow.innerText = " →";
heading = document.querySelector('h2');
// heading.insertAdjacentElement('beforeend', arrow);
// Arrow appears inside h2, at the end
// oldImg = document.querySelector('.oldImg');
// oldImg.remove();
// First old image is deleted from page
let imageContainer = document.querySelector('.images');
let oldImg = document.querySelector('.oldImg');
// imageContainer.removeChild(oldImg);

let oldImages = document.querySelectorAll('.oldImg');
// Loop through and remove each one
for (let img of oldImages) {
    img.remove();
}
// Example 5: Remove a specific child
// 8. Practice Exercises
// Try these on your own using the Solar System HTML file!
// Exercise 1: Change Attributes
// Exercise 2: Style Elements
// Exercise 3: Use classList
// javascript
btn = document.querySelector('button');
let box = document.querySelector('.box');
btn.addEventListener('click', function () {
    box.remove(); // Box disappears when button is clicked
});
// javascript
let list = document.querySelector('ul');
// let firstItem = list.children[0];
// firstItem.remove(); // First list item is removed





