const screen = document.getElementById("screen");
const clearBtn = document.getElementById("clear");
const numbers = document.querySelectorAll(".num");
const operators = document.querySelectorAll(".op")

let num1 = "";
let num2 = "";
let oper = null;
let answer = 0;
let clicks = 0;

function updateClearButton() {
  if (screen.innerHTML.length > 0) {
    clearBtn.classList.add("active");
  } else {
    clearBtn.classList.remove("active");
  }
}

numbers.forEach((num) => {
  num.addEventListener("click", () => {
    if (clicks < 13) {
      let numberPressed = num.innerHTML;
      screen.innerHTML += numberPressed;

      if (oper === null) num1 += numberPressed;
      else num2 += numberPressed;

      clicks++;
      updateClearButton();
    }
  });
});

operators.forEach((op) => {
  op.addEventListener("click", () => {
    if (clicks < 13 && oper === null) {
      let operatorPressed = op.innerHTML;
      screen.innerHTML += operatorPressed;

      oper = operatorPressed;
      clicks++;

      updateClearButton();
    }
  });
});

document.getElementById("=").onclick = function () {
  if (num1 === "" || num2 === "" || !oper) return;

  screen.append("=");

  let n1 = parseFloat(num1);
  let n2 = parseFloat(num2);

  if (oper === "+") answer = n1 + n2;
  else if (oper === "-") answer = n1 - n2;
  else if (oper === "x") answer = n1 * n2;
  else if (oper === "/") answer = n1 / n2;

  screen.append(answer);

  num1 = answer.toString();
  num2 = "";
  oper = null;

  updateClearButton();
}

clearBtn.onclick = function () {
  screen.innerHTML = "";
  num1 = "";
  num2 = "";
  oper = null;
  clicks = 0;

  updateClearButton();
}
