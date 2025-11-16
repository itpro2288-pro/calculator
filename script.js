let input = document.getElementById('inputBox');
let buttons = document.querySelectorAll('button');

let string = ""; // current input string
let lastResult = null; // store last calculated result
let arr = Array.from(buttons);

// --- Button Clicks ---
arr.forEach(button => {
    button.addEventListener('click', (e) => {
        handleInput(e.target.innerText);
    });
});

// --- Keyboard Input ---
document.addEventListener('keydown', (event) => {
    let key = event.key;

    if (key === 'Backspace') {
        event.preventDefault();
        del();
        return;
    }

    if (key === 'Enter') {
        event.preventDefault();
        calculate();
        return;
    }

    if (key.toLowerCase() === 'c') {
        event.preventDefault();
        clearAll();
        return;
    }

    if ((key >= '0' && key <= '9') || "+-*/().%".includes(key)) {
        event.preventDefault();
        // If we have a previous result and user starts typing a number, start fresh
        if (lastResult !== null) {
            string = "";
            lastResult = null;
        }
        string += key;
        input.value = string;
    }
});

// --- Button Input Handler ---
function handleInput(value) {
    if (value === '=') {
        calculate();
    } 
    else if (value === 'AC') {
        clearAll();
    } 
    else if (value === 'DEL') {
        del();
    } 
    else {
        if (lastResult !== null) {
            string = "";
            lastResult = null;
        }
        string += value;
        input.value = string;
    }
}

// --- Calculate ---
function calculate() {
    try {
        string = eval(string);
        input.value = string;
        lastResult = string; // store last result
    } catch {
        input.value = "Error";
        string = "";
        lastResult = null;
    }
}

// --- Clear All ---
function clearAll() {
    string = "";
    input.value = "";
    lastResult = null;
}

// --- Delete Last Character ---
function del() {
    if (string.length > 0) {
        string = string.slice(0, -1);
        input.value = string;
    } else {
        input.value = "";
    }
}
