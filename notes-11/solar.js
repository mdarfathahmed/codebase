let spaceImg = document.querySelector("img")
spaceImg.setAttribute("src", "https://media.istockphoto.com/id/692243858/photo/exoplanet-in-deep-space.jpg?s=612x612&w=0&k=20&c=KQ7B3RI8_D3qeD06RtE7IuEyiDHnLGDg-Hqp8Fe8PXU=")
spaceImg.setAttribute("id", "spaceImage")

// Exercise 2: Style Elements
let body = document.body
let h1 = document.createElement("h1")
body.append(h1)
h1.style.color = "cyan"
h1.innerText = "black"
h1.style.backgroundColor = "black"
h1.style.padding = "20px"

// Exercise 3: Use classList
let p = document.createElement("p")
p.innerText = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus blanditiis id porro, nemo similique pariatur veritatis in tempore eum doloremque alias optio quibusdam vero, velit voluptatibus ratione? Earum, atque molestias."
body.append(p)
p.classList.add("highlight")
console.log(p.classList.contains("highlight"));
let btn = document.createElement("button")
btn.innerText = "click"
body.append(btn)
btn.addEventListener("click", () => {
    p.classList.toggle("highlight")
})

// Exercise 5: Add & Remove Elements
let h3 = document.createElement("h3")
body.append(h3)
h3.innerText = "Created by JS"
h3.insertAdjacentElement("beforeend", p)

let btn1 = document.createElement("button")
btn1.innerText = "Click Me"
body.append(btn1)
let div = document.createElement("div")
div.classList.add("box")
body.append(div)
div.append(btn1)





