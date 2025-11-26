# Python Professional Calculator

## Quick Start
```bash
pip install -r requirements.txt
python backend/app.py
```

## Features
- ✅ High-precision calculations (28 decimal places)
- ✅ Scientific functions with NumPy
- ✅ Symbolic mathematics with SymPy
- ✅ Memory functions (M+, M-, MR, MC)
- ✅ Expression evaluation
- ✅ Three calculator modes
- ✅ Professional UI design
- ✅ Calculation history

## API Endpoints
- POST `/api/calculate` - Basic operations
- POST `/api/scientific` - Scientific functions
- POST `/api/evaluate` - Expression evaluation
- POST `/api/memory` - Memory operations
- GET `/api/history` - Calculation history

## Calculator Modes
1. **Basic** - Standard arithmetic
2. **Scientific** - Advanced mathematical functions
3. **Advanced** - Expression input and evaluation

## Dependencies
- Flask - Web framework
- NumPy - Numerical computations
- SymPy - Symbolic mathematics
- Flask-CORS - Cross-origin requests
- Flask-Limiter - Rate limiting