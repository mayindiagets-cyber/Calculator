const output = document.querySelector('.output');
const history = document.querySelector('.history');
const buttons = document.querySelectorAll('button');

let currentOperand = '';
let previousOperand = '';
let operation = undefined;

const calculate = () => {
    let result;
    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);
    if (isNaN(prev) || isNaN(current)) return;
    switch (operation) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            result = prev / current;
            break;
        case '%':
            result = prev % current;
            break;
        default:
            return;
    }
    currentOperand = result;
    operation = undefined;
    previousOperand = '';
};

const chooseOperation = (op) => {
    if (currentOperand === '') return;
    if (previousOperand !== '') {
        calculate();
    }
    operation = op;
    previousOperand = currentOperand;
    currentOperand = '';
};

const appendNumber = (number) => {
    if (number === '.' && currentOperand.includes('.')) return;
    currentOperand = currentOperand.toString() + number.toString();
};

const updateDisplay = () => {
    output.innerText = currentOperand;
    if (operation != null) {
        history.innerText = `${previousOperand} ${operation}`;
    } else {
        history.innerText = '';
    }
};

const clear = () => {
    currentOperand = '';
    previousOperand = '';
    operation = undefined;
};

const del = () => {
    currentOperand = currentOperand.toString().slice(0, -1);
};

buttons.forEach(button => {
    button.addEventListener('click', () => {
        switch (button.innerText) {
            case 'AC':
                clear();
                break;
            case 'DEL':
                del();
                break;
            case '+':
            case '-':
            case '*':
            case '/':
            case '%':
                chooseOperation(button.innerText);
                break;
            case '=':
                calculate();
                break;
            default:
                appendNumber(button.innerText);
        }
        updateDisplay();
    });
});
