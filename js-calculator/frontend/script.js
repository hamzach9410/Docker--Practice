class CommercialCalculator {
    constructor() {
        this.display = document.getElementById('display');
        this.history = document.getElementById('history');
        this.currentInput = '0';
        this.operator = null;
        this.previousInput = null;
        this.waitingForOperand = false;
        this.calculationHistory = [];
        this.memory = 0;
        
        this.initializeEventListeners();
    }
    
    initializeEventListeners() {
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    }
    
    updateDisplay() {
        this.display.value = this.currentInput;
    }
    
    updateHistory(calculation) {
        this.calculationHistory.unshift(calculation);
        if (this.calculationHistory.length > 5) {
            this.calculationHistory.pop();
        }
        this.history.textContent = this.calculationHistory[0] || '';
    }
    
    handleKeyboard(e) {
        e.preventDefault();
        if (e.key >= '0' && e.key <= '9' || e.key === '.') {
            appendToDisplay(e.key);
        } else if (e.key === '+') {
            appendToDisplay('+');
        } else if (e.key === '-') {
            appendToDisplay('-');
        } else if (e.key === '*') {
            appendToDisplay('*');
        } else if (e.key === '/') {
            appendToDisplay('/');
        } else if (e.key === 'Enter' || e.key === '=') {
            calculate();
        } else if (e.key === 'Escape' || e.key.toLowerCase() === 'c') {
            clearDisplay();
        } else if (e.key === 'Backspace') {
            backspace();
        } else if (e.key === '%') {
            percentage();
        }
    }
}

const calculator = new CommercialCalculator();

function appendToDisplay(value) {
    if (calculator.currentInput === '0' && value !== '.' && !['+', '-', '*', '/'].includes(value)) {
        calculator.currentInput = value;
    } else {
        calculator.currentInput += value;
    }
    calculator.updateDisplay();
}

function clearDisplay() {
    calculator.currentInput = '0';
    calculator.operator = null;
    calculator.previousInput = null;
    calculator.waitingForOperand = false;
    calculator.updateDisplay();
}

function clearEntry() {
    calculator.currentInput = '0';
    calculator.updateDisplay();
}

function backspace() {
    if (calculator.currentInput.length > 1) {
        calculator.currentInput = calculator.currentInput.slice(0, -1);
    } else {
        calculator.currentInput = '0';
    }
    calculator.updateDisplay();
}

function percentage() {
    const num = parseFloat(calculator.currentInput);
    if (!isNaN(num)) {
        calculator.currentInput = (num / 100).toString();
        calculator.updateDisplay();
    }
}

function toggleSign() {
    if (calculator.currentInput !== '0') {
        if (calculator.currentInput.startsWith('-')) {
            calculator.currentInput = calculator.currentInput.substring(1);
        } else {
            calculator.currentInput = '-' + calculator.currentInput;
        }
        calculator.updateDisplay();
    }
}

function memoryClear() {
    calculator.memory = 0;
}

function memoryRecall() {
    calculator.currentInput = calculator.memory.toString();
    calculator.updateDisplay();
}

function memoryAdd() {
    calculator.memory += parseFloat(calculator.currentInput) || 0;
}

function memorySubtract() {
    calculator.memory -= parseFloat(calculator.currentInput) || 0;
}

async function calculate() {
    try {
        let expression = calculator.currentInput;
        expression = expression.replace(/×/g, '*').replace(/÷/g, '/');
        
        const result = Function('"use strict"; return (' + expression + ')')();
        
        const calculation = `${calculator.currentInput} = ${result}`;
        calculator.updateHistory(calculation);
        
        calculator.currentInput = result.toString();
        calculator.updateDisplay();
    } catch (error) {
        calculator.currentInput = 'Error';
        calculator.updateDisplay();
        setTimeout(() => {
            calculator.currentInput = '0';
            calculator.updateDisplay();
        }, 2000);
    }
}