'use strict';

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
        throw new Error("Cannot divide by zero");
    }
    return a / b;
}

function calculate(expression) {
    const tokens = expression.match(/(\d*\.?\d+)|([+\-*/])/g);

    if (!tokens) {
        throw new Error("Invalid Expression");
    }

    const operators = {
        '*': multiply,
        '/': divide,
        '+': add,
        '-': subtract
    };

    let values = tokens.map(t => (isNaN(t) ? t : parseFloat(t)));

    const applyOps = (ops) => {
        const newValues = [];
        let i = 0;
        while (i < values.length) {
            if (ops.includes(values[i + 1])) {
                const result = operators[values[i + 1]](values[i], values[i + 2]);
                values.splice(i, 3, result);
                i = 0;
            } else {
                i++;
            }
        }
    };

    applyOps(['*', '/']);
    applyOps(['+', '-']);

    return values[0];
}

const display = document.getElementById('display');
const calculator = document.querySelector('.Calculator');

calculator.addEventListener('click', function(e) {
    if (e.target.tagName !== 'BUTTON') {
        return;
    }

    const value = e.target.value;
    const action = e.target.id;

    if (action === 'clear') {
        display.value = '';
    } else if (value === '=') {
        if (display.value) {
            try {
                const result = calculate(display.value);
                display.value = result;
            } catch (error) {
                display.value = 'Error';
            }
        }
    } else {
        display.value += value;
    }
});