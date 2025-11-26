class ProfessionalCalculator {
    constructor() {
        this.display = document.getElementById('display');
        this.history = document.getElementById('history');
        this.currentInput = '0';
        this.expression = '';
        this.memory = 0;
        this.calculationHistory = [];
        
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
            appendNumber(e.key);
        } else if (e.key === '+') {
            appendOperator('+');
        } else if (e.key === '-') {
            appendOperator('-');
        } else if (e.key === '*') {
            appendOperator('*');
        } else if (e.key === '/') {
            appendOperator('/');
        } else if (e.key === 'Enter' || e.key === '=') {
            calculate();
        } else if (e.key === 'Escape' || e.key.toLowerCase() === 'c') {
            clearAll();
        } else if (e.key === 'Backspace') {
            backspace();
        }
    }
}

const calculator = new ProfessionalCalculator();

function appendNumber(num) {
    if (calculator.currentInput === '0' && num !== '.') {
        calculator.currentInput = num;
    } else if (num === '.' && calculator.currentInput.includes('.')) {
        return;
    } else {
        calculator.currentInput += num;
    }
    calculator.updateDisplay();
}

function appendOperator(op) {
    if (calculator.expression && !calculator.expression.endsWith(' ')) {
        calculator.expression += ` ${calculator.currentInput} ${op} `;
    } else {
        calculator.expression = `${calculator.currentInput} ${op} `;
    }
    calculator.currentInput = '0';
    calculator.updateDisplay();
}

function clearAll() {
    calculator.currentInput = '0';
    calculator.expression = '';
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

async function calculate() {
    try {
        const fullExpression = calculator.expression + calculator.currentInput;
        
        const response = await fetch('/api/evaluate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                expression: fullExpression
            })
        });
        
        const data = await response.json();
        
        if (data.error) {
            throw new Error(data.error);
        }
        
        calculator.updateHistory(data.calculation);
        calculator.currentInput = data.result.toString();
        calculator.expression = '';
        calculator.updateDisplay();
        
    } catch (error) {
        calculator.currentInput = 'Error';
        calculator.updateDisplay();
        setTimeout(() => {
            calculator.currentInput = '0';
            calculator.expression = '';
            calculator.updateDisplay();
        }, 2000);
    }
}

async function memoryOperation(operation) {
    try {
        const value = parseFloat(calculator.currentInput) || 0;
        
        const response = await fetch('/api/memory', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                operation: operation,
                value: value
            })
        });
        
        const data = await response.json();
        
        if (operation === 'recall') {
            calculator.currentInput = data.memory.toString();
            calculator.updateDisplay();
        }
        
        calculator.memory = data.memory;
        
    } catch (error) {
        console.error('Memory operation failed:', error);
    }
}