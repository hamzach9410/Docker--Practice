const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet());
app.use(cors());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// Calculator API endpoints
app.post('/api/calculate', (req, res) => {
  try {
    const { operation, num1, num2 } = req.body;
    
    if (typeof num1 !== 'number' || typeof num2 !== 'number') {
      return res.status(400).json({ error: 'Invalid input: numbers required' });
    }
    
    let result;
    switch (operation) {
      case 'add':
        result = num1 + num2;
        break;
      case 'subtract':
        result = num1 - num2;
        break;
      case 'multiply':
        result = num1 * num2;
        break;
      case 'divide':
        if (num2 === 0) {
          return res.status(400).json({ error: 'Division by zero not allowed' });
        }
        result = num1 / num2;
        break;
      case 'power':
        result = Math.pow(num1, num2);
        break;
      case 'percentage':
        result = (num1 * num2) / 100;
        break;
      default:
        return res.status(400).json({ error: 'Invalid operation' });
    }
    
    res.json({ result: parseFloat(result.toFixed(10)) });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/scientific', (req, res) => {
  try {
    const { operation, num } = req.body;
    
    if (typeof num !== 'number') {
      return res.status(400).json({ error: 'Invalid input: number required' });
    }
    
    let result;
    switch (operation) {
      case 'sin':
        result = Math.sin(num);
        break;
      case 'cos':
        result = Math.cos(num);
        break;
      case 'tan':
        result = Math.tan(num);
        break;
      case 'log':
        result = Math.log10(num);
        break;
      case 'ln':
        result = Math.log(num);
        break;
      case 'sqrt':
        result = Math.sqrt(num);
        break;
      default:
        return res.status(400).json({ error: 'Invalid scientific operation' });
    }
    
    res.json({ result: parseFloat(result.toFixed(10)) });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.listen(PORT, () => {
  console.log(`Commercial Calculator Server running on port ${PORT}`);
});