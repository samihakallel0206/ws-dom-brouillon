// alert("Hello")

const division = document.getElementsByTagName("div");
// console.log(division)

const carte = document.getElementsByClassName("carte");
// console.log(carte)

const h2 = document.getElementsByTagName("h2");
// console.log(h2)

//the first p in the page
const parag = document.querySelector("p");
// console.log(parag)
//. for class (css)
const pargraph = document.querySelector(".carte");
console.log(pargraph);
// # for id (css)


const image = document.getElementById("img-dom");
// console.log(image)

image.alt = "dom test";
image.setAttribute("alt", "dom dom");

// image.src= "https://images.unsplash.com/photo-1778017825902-5d212f5ce532?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw4fHx8ZW58MHx8fHx8"
image.setAttribute("width", "100%");
image.style.borderRadius = "25px";

// image.addEventListener("mouseover", function(){
//     image.src= "https://images.unsplash.com/photo-1778017825902-5d212f5ce532?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw4fHx8ZW58MHx8fHx8"
// })

image.addEventListener("mouseout", function () {
  image.src = "./9-dom-example.png";
});

document.title = "DOM";
const p = document.querySelectorAll("p");
// console.log(p)
//traget h2 by ID
const title = document.getElementById("titre");
title.textContent = "Bonjour!!!";
title.innerHTML = "Hello DOM";
title.style.color = "red";

const hideBtn = document.getElementById("hide");
// console.log(hideBtn)
hideBtn.classList = "hide";
hideBtn.addEventListener("click", function () {
  document.querySelector(".p2").remove();
});

const list = document.querySelector("#list");
// console.log(list)

const listOne = document.createElement("li")
list.appendChild(listOne)
listOne.innerHTML ="First Option"

//target of parent
const div = document.getElementById("secDiv")
// creation of element
const btn = document.createElement("button")
//placement
div.appendChild(btn)
//chnagement of attributes /content
btn.innerHTML='test'
btn.classList='new'
