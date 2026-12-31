// getting the elements
const main = document.querySelector('main')
const heading = document.querySelector('h1')
const paragraph = document.querySelector('p')
const button = document.querySelector('button')
const img = document.querySelector('img')
const list = document.querySelector("ul")
const moodBtn = document.querySelector(".mood-btn")

// changing the heading text
heading.textContent = "New title"

//adding a new class
heading.classList.add("highlight")

//toggling the class on and off
button.addEventListener("click", () => heading.classList.toggle("highlight"))

//removing a class
heading.classList.remove("highlight")

// changing an attribute
img.src="../day-04/images/crochet-bag.JPG"

//create a new element
const item = document.createElement("li")
item.textContent = "Coding"

//appending to ul
list.append(item)


// mood changer
moodBtn.addEventListener("click", () => {
        heading.textContent = "I am now angry!";
        main.classList.toggle("container")
})


