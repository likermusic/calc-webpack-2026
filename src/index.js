import { sum } from "./test.js";
import "./style.css";
import Image from "./image.png";

sum(2, 3);

let a = 4;

let b;

console.log(a == 2);

// console.log(222);

function component() {
  const element = document.createElement("div");
  element.textContent = "Hello TEXT";
  element.classList.add("hello");
  element.insertAdjacentHTML("afterbegin", `<img src=${Image}>`);
  return element;
}

document.body.appendChild(component());
