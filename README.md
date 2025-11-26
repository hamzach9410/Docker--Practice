# 🧮 Commercial Grade Calculators with Docker

Professional Windows-style calculators built with JavaScript and Python, fully containerized with Docker.

## 🚀 Quick Start with Docker

### Pull and Run from Docker Hub
```bash
# JavaScript Calculator
docker run -d -p 3000:3000 hamzach9410/js-calculator:latest

# Python Calculator  
docker run -d -p 5000:5000 hamzach9410/py-calculator:latest
```

### Access Applications
- **JavaScript Calculator**: http://localhost:3000
- **Python Calculator**: http://localhost:5000

## 📁 Project Structure

```
calculators/
├── js-calculator/           # JavaScript Calculator
│   ├── frontend/           # HTML, CSS, JS files
│   ├── backend/            # Node.js Express server
│   ├── Dockerfile          # Docker configuration
│   └── package.json        # Dependencies
├── py-calculator/          # Python Calculator
│   ├── frontend/           # HTML, CSS, JS files
│   ├── backend/            # Flask server
│   ├── Dockerfile          # Docker configuration
│   └── requirements.txt    # Python dependencies
├── docker-compose.yml      # Multi-container setup
└── README.md              # This file
```

## 🛠️ Local Development

### Prerequisites
- Docker & Docker Compose
- Node.js 18+ (for local JS development)
- Python 3.9+ (for local Python development)

### Build from Source
```bash
# Clone repository
git clone https://github.com/hamzach9410/Docker--Practice.git
cd Docker--Practice

# Build and run with Docker Compose
docker-compose up --build

# Or build individually
cd js-calculator
docker build -t js-calculator .
docker run -p 3000:3000 js-calculator

cd ../py-calculator
docker build -t py-calculator .
docker run -p 5000:5000 py-calculator
```

## 🎯 Features

### JavaScript Calculator
- ✅ Windows default calculator design
- ✅ Basic arithmetic operations
- ✅ Memory functions (MC, MR, M+, M-)
- ✅ Keyboard shortcuts support
- ✅ Real-time calculations
- ✅ Node.js + Express backend
- ✅ Commercial-grade security

### Python Calculator
- ✅ Windows default calculator design
- ✅ High-precision calculations (28 decimal places)
- ✅ Advanced mathematical operations
- ✅ Memory functions (MC, MR, M+, M-)
- ✅ Expression evaluation
- ✅ Flask + NumPy + SymPy backend
- ✅ Rate limiting and validation

## 🔧 Docker Commands

### Basic Operations
```bash
# Pull latest images
docker pull hamzach9410/js-calculator:latest
docker pull hamzach9410/py-calculator:latest

# Run containers
docker run -d -p 3000:3000 hamzach9410/js-calculator:latest
docker run -d -p 5000:5000 hamzach9410/py-calculator:latest

# View running containers
docker ps

# Stop containers
docker stop <container_id>

# View logs
docker logs <container_id>
```

### Docker Compose
```bash
# Start both calculators
docker-compose up -d

# Stop all services
docker-compose down

# Rebuild and start
docker-compose up --build

# View logs
docker-compose logs js-calculator
docker-compose logs py-calculator
```

### Save/Load Images
```bash
# Save image to file
docker save hamzach9410/py-calculator:latest -o py-calculator.tar

# Load image from file
docker load -i py-calculator.tar

# Compressed save
docker save hamzach9410/py-calculator:latest | gzip > py-calculator.tar.gz
docker load < py-calculator.tar.gz
```

## 🌐 Docker Hub

### Available Images
- **JavaScript Calculator**: `hamzach9410/js-calculator:latest`
- **Python Calculator**: `hamzach9410/py-calculator:latest`

### Push to Registry
```bash
# Tag images
docker tag js-calculator hamzach9410/js-calculator:latest
docker tag py-calculator hamzach9410/py-calculator:latest

# Login and push
docker login
docker push hamzach9410/js-calculator:latest
docker push hamzach9410/py-calculator:latest
```

## ⌨️ Keyboard Shortcuts

Both calculators support full keyboard input:

- **Numbers**: `0-9`, **Decimal**: `.`
- **Operators**: `+`, `-`, `*`, `/`
- **Calculate**: `Enter` or `=`
- **Clear**: `Escape` or `C`
- **Backspace**: `Backspace`
- **Percentage**: `%`

## 🏗️ Architecture

### JavaScript Calculator
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Security**: Helmet, CORS, Rate Limiting
- **Container**: Node.js 18 Alpine Linux

### Python Calculator
- **Frontend**: HTML5, CSS3, JavaScript
- **Backend**: Flask, NumPy, SymPy
- **Features**: High precision, symbolic math
- **Container**: Python 3.9 Slim Linux

## 🔒 Security Features

- Rate limiting on API endpoints
- Input validation and sanitization
- CORS protection
- Helmet security headers
- Error handling and logging
- Safe expression evaluation

## 📱 Responsive Design

- Windows default calculator appearance
- Mobile-responsive layout
- Professional UI/UX design
- Clean, modern styling
- Consistent button behavior

## 🚀 Production Deployment

### Docker Swarm
```bash
docker service create --name js-calc --publish 3000:3000 hamzach9410/js-calculator:latest
docker service create --name py-calc --publish 5000:5000 hamzach9410/py-calculator:latest
```

### Kubernetes
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: js-calculator
spec:
  replicas: 2
  selector:
    matchLabels:
      app: js-calculator
  template:
    metadata:
      labels:
        app: js-calculator
    spec:
      containers:
      - name: js-calculator
        image: hamzach9410/js-calculator:latest
        ports:
        - containerPort: 3000
```

## 📄 License

MIT License - Commercial use allowed

## 👨‍💻 Author

**Hamza Ch** - [hamzach9410](https://github.com/hamzach9410)

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📞 Support

For support and questions:
- Create an issue on GitHub
- Docker Hub: [hamzach9410](https://hub.docker.com/u/hamzach9410)

---

⭐ **Star this repository if you found it helpful!**