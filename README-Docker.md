# Docker Setup for Calculators

## Quick Start with Docker Compose

```bash
# Build and run both calculators
docker-compose up --build

# Run in background
docker-compose up -d --build

# Stop containers
docker-compose down
```

## Individual Container Setup

### JavaScript Calculator
```bash
cd js-calculator
docker build -t js-calculator .
docker run -p 3000:3000 js-calculator
```

### Python Calculator
```bash
cd py-calculator
docker build -t py-calculator .
docker run -p 5000:5000 py-calculator
```

## Access Applications
- **JavaScript Calculator**: http://localhost:3000
- **Python Calculator**: http://localhost:5000

## Docker Commands
```bash
# View running containers
docker ps

# View logs
docker-compose logs js-calculator
docker-compose logs py-calculator

# Rebuild specific service
docker-compose up --build js-calculator
```