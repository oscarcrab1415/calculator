// Calculator JavaScript

// Step 1: Basic Math Functions
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return "Error: Div by 0";
    }
    return a / b;
}

// Step 2: operate() function - executes the correct operation
function operate(operator, a, b) {
    // Convert strings to numbers
    a = Number(a);
    b = Number(b);

    // Use a switch statement to choose the operation
    switch(operator) {
        case '+':
            return add(a, b);
        case '-':
            return subtract(a, b);
        case '×':
            return multiply(a, b);
        case '÷':
            return divide(a, b);
        default:
            return "Error";
    }
}

// Step 3: Calculator State Variables
let firstNumber = '';
let secondNumber = '';
let currentOperator = null;
let shouldResetDisplay = false;

// Step 4: Get DOM Elements
const display = document.querySelector('.display');
const numberButtons = document.querySelectorAll('.number');
const operatorButtons = document.querySelectorAll('.operator');
const equalsButton = document.querySelector('.equals');
const clearButton = document.querySelector('.clear');
const deleteButton = document.querySelector('.delete');
const decimalButton = document.querySelector('.decimal');

// Step 5: Helper Functions

// Update the display
function updateDisplay(value) {
    display.textContent = value;
}

// Append a number to the display
function appendNumber(number) {
    if (shouldResetDisplay) {
        display.textContent = '';
        shouldResetDisplay = false;
    }

    // Prevent multiple leading zeros
    if (display.textContent === '0' && number !== '.') {
        display.textContent = number;
    } else {
        display.textContent += number;
    }
}

// Handle operator button clicks
function chooseOperator(operator) {
    if (currentOperator !== null) {
        // If there's already an operator, calculate first
        calculate();
    }

    firstNumber = display.textContent;
    currentOperator = operator;
    shouldResetDisplay = true;
}

// Calculate the result
function calculate() {
    if (currentOperator === null || shouldResetDisplay) return;

    secondNumber = display.textContent;
    let result = operate(currentOperator, firstNumber, secondNumber);

    // Round long decimals to prevent overflow
    if (typeof result === 'number' && !Number.isInteger(result)) {
        result = Math.round(result * 100000000) / 100000000;
    }

    updateDisplay(result);
    currentOperator = null;
    firstNumber = '';
    secondNumber = '';
}

// Clear everything
function clear() {
    display.textContent = '0';
    firstNumber = '';
    secondNumber = '';
    currentOperator = null;
    shouldResetDisplay = false;
}

// Delete last digit
function deleteDigit() {
    if (display.textContent.length === 1 || display.textContent === 'Error: Div by 0') {
        display.textContent = '0';
    } else {
        display.textContent = display.textContent.slice(0, -1);
    }
}

// Add decimal point
function appendDecimal() {
    if (shouldResetDisplay) {
        display.textContent = '0';
        shouldResetDisplay = false;
    }

    // Prevent multiple decimal points
    if (!display.textContent.includes('.')) {
        display.textContent += '.';
    }
}

// Step 6: Event Listeners

// Number buttons
numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        appendNumber(button.textContent);
    });
});

// Operator buttons
operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        chooseOperator(button.textContent);
    });
});

// Equals button
equalsButton.addEventListener('click', calculate);

// Clear button
clearButton.addEventListener('click', clear);

// Delete button
deleteButton.addEventListener('click', deleteDigit);

// Decimal button
decimalButton.addEventListener('click', appendDecimal);

console.log("Calculator ready! Click buttons to use it.");
