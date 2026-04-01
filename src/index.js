import "./style.css";
import Image from "./image.png";
// import "./app.js";
// import "./test.js";
// import { joinArr } from "./test.js";

// sum(2, 3);

// let a = 4;

// let b;

// b = 5;
// alert(a);
// alert(b);

// console.log(a === 2);

// console.log(b);

function component() {
  // const element = document.createElement("div");
  // element.textContent = "Hello TEXT";
  // element.classList.add("hello");
  // element.insertAdjacentHTML("afterbegin", `<img src=${Image}>`);
  // return element;
  document.body.insertAdjacentHTML(
    "afterbegin",
    `<button id="calcJoin">Click me</button>`,
  );
}

// document.body.appendChild(component());
component();

// document.querySelector("#calcJoin").addEventListener("click", joinArr);
