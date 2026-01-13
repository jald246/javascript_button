let count = 0;

let button = document.querySelector("button");
let display = document.getElementById("clicks");

function btnPressed() {
  count += 1;
  display.textContent = count;
}
