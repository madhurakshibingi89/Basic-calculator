const display = document.getElementById('display');
let isCalculated = false;

function appendNumber(num) {
    // If an answer was just displayed, overwrite it instead of appending
    if (display.value === '0' || isCalculated) {
        display.value = num;
        isCalculated = false;
    } else {
        display.value += num;
    }
}

function appendOperator(op) {
    isCalculated = false;
    const lastChar = display.value.slice(-1);
    
    // Simple check: don't allow two operators side by side
    if (['+', '-', '*', '/'].includes(lastChar)) {
        return; 
    }
    display.value += op;
}

function clearScreen() {
    display.value = '0';
}

function calculate() {
    try {
        // eval() executes the string equation directly
        let result = eval(display.value);
        
        display.value = result;
        isCalculated = true; 
    } catch (error) {
        display.value = 'Error';
        isCalculated = true;
    }
}
function deleteLast() {
    // If the display has more than 1 character, remove the last one
    if (display.value.length > 1) {
        display.value = display.value.slice(0, -1);
    } else {
        // If only 1 character is left, reset it back to 0
        display.value = '0';
    }
}

