// script.js
const display = document.getElementById('display');

// Append numbers or operators to the display
function appendToDisplay(input) {
    display.value += input;
}

// Clear the entire display
function clearDisplay() {
    display.value = "";
}

// Remove the last character entered
function backspace() {
    display.value = display.value.slice(0, -1);
}

// Calculate the result
function calculate() {
    try {
        // eval() takes the string (e.g., "2+2") and computes it
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
        // Reset error after 1.5 seconds
        setTimeout(() => clearDisplay(), 1500);
    }
}


