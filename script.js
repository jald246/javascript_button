let clickNum =0;
let speed = 500;

let button = document.querySelector("button");
let displayNum = document.getElementById("clicks");

function btnPressed() {
  clickNum += 1;
  displayNum.textContent = clickNum;
}