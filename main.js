const display = document.getElementById("display");

let firstNumber = null;
let operator = null;
let waitingForSecond = null;

document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => handleClick(btn.textContent))
});

document.addEventListener("keydown", e => {
  const key = e.key;

  if (!isNaN(key)) handleClick(key);
  if (key === ".") handleClick(".");
  if (key === "+") handleClick("+");
  if (key === "-") handleClick("-");
  if (key === "*") handleClick("x");
  if (key === "/") handleClick("/");
  if (key === "Enter") handleClick("=");
  if (key === "Backspace") backspace();
  if (key === "Escape") reset();
});

function handleClick(value) {
    if (!isNaN(value)) {
        inputNumber(value)
    }
    else if (value ==="."){
        inputDecimal()
    }
    else if (value === "C") {
        reset()
    }
    else if (value === "⌫"){
        backspace()
    }
    else if (value === "=") {
        calculate()
    }
    else {
        setOperator(value)
    }
}

function inputNumber(num) {
    if (waitingForSecond) {
        display.textContent = num;
        waitingForSecond = false;
    }
    else {
        display.textContent = display.textContent === "0" ? num : display.textContent + num;
    }
}

function inputDecimal() {
  if (waitingForSecond) {
    display.textContent = "0.";
    waitingForSecond = false;
    return;
  }

  if (!display.textContent.includes(".")) {
    display.textContent += ".";
  }
}

function setOperator(op) {
    firstNumber = parseFloat(display.textContent)
    operator = op
    waitingForSecond = true;
}

function calculate() {
    const secondNumber = parseFloat(display.textContent);
    let result = 0

    switch (operator) {
        case "+":
            result = firstNumber + secondNumber;
            break;
        case "-":
            result = firstNumber - secondNumber;
            break;
        case "x":
            result = firstNumber * secondNumber;
            break;
        case "/" :
            result = firstNumber / secondNumber;
            break;
        default:
            return 
    }

    display.textContent = result;
    operator = null
}

function backspace() {
    if (waitingForSecond) return;

    const text = display.textContent.slice(0,-1)
    display.textContent = text || 0;
}

function reset() {
    display.textContent = "0"
    firstNumber = null
    operator = null
    waitingForSecond = false;
}