let currentNumber = "";
let previousNumber = "";
let operator = null;
let resetScreen = false;

const result = document.getElementById("result");
const history = document.getElementById("history");

function appendNumber(number) {

    if (resetScreen) {
        currentNumber = "";
        resetScreen = false;
    }

    if (number === "." && currentNumber.includes(".")) {
        return;
    }

    if (currentNumber === "" && number === ".") {
        currentNumber = "0.";
    } else {
        currentNumber += number;
    }

    updateDisplay();
}

function chooseOperator(op) {

    if (currentNumber === "" && previousNumber === "") {
        return;
    }

    if (previousNumber !== "" && currentNumber !== "") {
        calculate();
    }

    if (currentNumber !== "") {
        previousNumber = currentNumber;
    }

    operator = op;
    currentNumber = "";
    resetScreen = false;

    history.textContent =
        previousNumber + " " + getOperatorSymbol(op);
}

function calculate() {

    if (previousNumber === "" || currentNumber === "" || !operator) {
        return;
    }

    let previous = parseFloat(previousNumber);
    let current = parseFloat(currentNumber);
    let answer;

    switch (operator) {

        case "+":
            answer = previous + current;
            break;

        case "-":
            answer = previous - current;
            break;

        case "*":
            answer = previous * current;
            break;

        case "/":
            if (current === 0) {
                result.textContent = "Error";
                currentNumber = "";
                previousNumber = "";
                operator = null;
                return;
            }
            answer = previous / current;
            break;
    }

    answer = Number(answer.toFixed(10));

    history.textContent =
        previousNumber + " " +
        getOperatorSymbol(operator) + " " +
        currentNumber + " =";

    currentNumber = answer.toString();
    previousNumber = "";
    operator = null;
    resetScreen = true;

    updateDisplay();
}

function percentage() {

    if (currentNumber === "") {
        return;
    }

    currentNumber = (parseFloat(currentNumber) / 100).toString();

    updateDisplay();
}

function clearDisplay() {

    currentNumber = "";
    previousNumber = "";
    operator = null;
    resetScreen = false;

    history.textContent = "";
    result.textContent = "0";
}

function deleteLast() {

    if (currentNumber.length > 0) {
        currentNumber = currentNumber.slice(0, -1);
    }

    updateDisplay();
}

function updateDisplay() {

    if (currentNumber === "") {
        result.textContent = "0";
    } else {
        result.textContent = currentNumber;
    }
}

function getOperatorSymbol(op) {

    if (op === "*") return "×";
    if (op === "/") return "÷";
    if (op === "-") return "−";
    return "+";
}

document.addEventListener("keydown", function(event) {

    const key = event.key;

    if (!isNaN(key) || key === ".") {
        appendNumber(key);
    }

    if (key === "+" || key === "-" || key === "*" || key === "/") {
        chooseOperator(key);
    }

    if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    }

    if (key === "Backspace") {
        deleteLast();
    }

    if (key === "Escape") {
        clearDisplay();
    }

    if (key === "%") {
        percentage();
    }

});