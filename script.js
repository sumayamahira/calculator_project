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

