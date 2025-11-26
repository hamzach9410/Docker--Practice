from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address
import math
import numpy as np
import sympy as sp
import os
from decimal import Decimal, getcontext

# Set precision for decimal calculations
getcontext().prec = 28

app = Flask(__name__)
CORS(app)

# Rate limiting
limiter = Limiter(
    key_func=get_remote_address,
    app=app,
    default_limits=["200 per day", "50 per hour"]
)

class CommercialCalculator:
    def __init__(self):
        self.history = []
        self.memory = 0
    
    def basic_operation(self, num1, num2, operation):
        """Perform basic arithmetic operations"""
        try:
            num1, num2 = Decimal(str(num1)), Decimal(str(num2))
            
            operations = {
                'add': lambda x, y: x + y,
                'subtract': lambda x, y: x - y,
                'multiply': lambda x, y: x * y,
                'divide': lambda x, y: x / y if y != 0 else None,
                'power': lambda x, y: x ** y,
                'modulo': lambda x, y: x % y if y != 0 else None,
                'percentage': lambda x, y: (x * y) / 100
            }
            
            if operation not in operations:
                raise ValueError("Invalid operation")
            
            result = operations[operation](num1, num2)
            
            if result is None:
                raise ValueError("Division by zero")
            
            return float(result)
        
        except Exception as e:
            raise ValueError(f"Calculation error: {str(e)}")
    
    def scientific_operation(self, num, operation):
        """Perform scientific operations"""
        try:
            operations = {
                'sin': math.sin,
                'cos': math.cos,
                'tan': math.tan,
                'asin': math.asin,
                'acos': math.acos,
                'atan': math.atan,
                'sinh': math.sinh,
                'cosh': math.cosh,
                'tanh': math.tanh,
                'log': math.log10,
                'ln': math.log,
                'sqrt': math.sqrt,
                'cbrt': lambda x: x ** (1/3),
                'exp': math.exp,
                'abs': abs,
                'factorial': math.factorial,
                'degrees': math.degrees,
                'radians': math.radians
            }
            
            if operation not in operations:
                raise ValueError("Invalid scientific operation")
            
            if operation == 'factorial' and (num < 0 or num != int(num)):
                raise ValueError("Factorial only defined for non-negative integers")
            
            result = operations[operation](num)
            return result
        
        except Exception as e:
            raise ValueError(f"Scientific calculation error: {str(e)}")
    
    def evaluate_expression(self, expression):
        """Safely evaluate mathematical expressions"""
        try:
            # Replace common symbols
            expression = expression.replace('^', '**')
            expression = expression.replace('π', str(math.pi))
            expression = expression.replace('e', str(math.e))
            
            # Use sympy for safe evaluation
            result = sp.sympify(expression).evalf()
            return float(result)
        
        except Exception as e:
            raise ValueError(f"Expression evaluation error: {str(e)}")

calculator = CommercialCalculator()

@app.route('/')
def index():
    return send_from_directory('../frontend', 'index.html')

@app.route('/<path:filename>')
def static_files(filename):
    return send_from_directory('../frontend', filename)

@app.route('/api/calculate', methods=['POST'])
@limiter.limit("30 per minute")
def calculate():
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        operation = data.get('operation')
        num1 = data.get('num1')
        num2 = data.get('num2')
        
        if operation is None or num1 is None or num2 is None:
            return jsonify({'error': 'Missing required parameters'}), 400
        
        result = calculator.basic_operation(num1, num2, operation)
        
        # Add to history
        calculation = f"{num1} {operation} {num2} = {result}"
        calculator.history.append(calculation)
        if len(calculator.history) > 100:
            calculator.history.pop(0)
        
        return jsonify({
            'result': result,
            'calculation': calculation
        })
    
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/api/scientific', methods=['POST'])
@limiter.limit("30 per minute")
def scientific():
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        operation = data.get('operation')
        num = data.get('num')
        
        if operation is None or num is None:
            return jsonify({'error': 'Missing required parameters'}), 400
        
        result = calculator.scientific_operation(num, operation)
        
        # Add to history
        calculation = f"{operation}({num}) = {result}"
        calculator.history.append(calculation)
        if len(calculator.history) > 100:
            calculator.history.pop(0)
        
        return jsonify({
            'result': result,
            'calculation': calculation
        })
    
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/api/evaluate', methods=['POST'])
@limiter.limit("20 per minute")
def evaluate():
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        expression = data.get('expression')
        
        if not expression:
            return jsonify({'error': 'No expression provided'}), 400
        
        result = calculator.evaluate_expression(expression)
        
        # Add to history
        calculation = f"{expression} = {result}"
        calculator.history.append(calculation)
        if len(calculator.history) > 100:
            calculator.history.pop(0)
        
        return jsonify({
            'result': result,
            'calculation': calculation
        })
    
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/api/history', methods=['GET'])
def get_history():
    return jsonify({'history': calculator.history[-10:]})  # Last 10 calculations

@app.route('/api/memory', methods=['POST'])
def memory_operations():
    try:
        data = request.get_json()
        operation = data.get('operation')
        value = data.get('value', 0)
        
        if operation == 'store':
            calculator.memory = value
        elif operation == 'recall':
            return jsonify({'memory': calculator.memory})
        elif operation == 'add':
            calculator.memory += value
        elif operation == 'subtract':
            calculator.memory -= value
        elif operation == 'clear':
            calculator.memory = 0
        
        return jsonify({'memory': calculator.memory})
    
    except Exception as e:
        return jsonify({'error': 'Memory operation failed'}), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)