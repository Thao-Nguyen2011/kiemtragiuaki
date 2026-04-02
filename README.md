# Student Information System - DevOps Project

## Project Overview
A full-stack web application for managing student information with Docker containerization and DevOps best practices.

### Features
- ✅ RESTful API Backend (Node.js + Express)
- ✅ Interactive Frontend (HTML5 + Vanilla JavaScript)
- ✅ PostgreSQL Database
- ✅ Docker & Docker Compose
- ✅ Health Check & About Endpoints
- ✅ Multi-branch Git workflow

### Technology Stack
- **Backend**: Node.js, Express.js, PostgreSQL
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Database**: PostgreSQL 15
- **Containerization**: Docker, Docker Compose
- **Version Control**: Git

### Project Structure
```
.
├── backend/               # Node.js API server
│   ├── server.js         # Express application
│   ├── package.json      # Dependencies
│   └── Dockerfile        # Backend container image
├── frontend/             # Web UI
│   ├── index.html        # Main application
│   ├── nginx.conf        # Nginx configuration
│   └── Dockerfile        # Frontend container image
├── database/
│   └── init/
│       └── 01_init.sql   # Database initialization
├── docker-compose.yml    # Container orchestration
├── .env                  # Environment variables
└── .gitignore           # Git ignore rules
```

### Prerequisites
- Docker & Docker Compose
- Node.js 18+ (for local development)
- PostgreSQL 15 (or use Docker)

### Quick Start

#### Using Docker Compose (Recommended)
```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

#### Local Development
```bash
# Backend setup
cd backend
npm install
npm start

# Frontend
Open frontend/index.html in browser
```

### API Endpoints

#### Health Check
```
GET /health
Response: { "status": "ok", "service": "Student Information Service" }
```

#### About
```
GET /about
Response: {
  "studentName": "Nguyễn Thảo",
  "studentId": "20112004",
  "class": "Class 20112004",
  "message": "Welcome to Student Information Service"
}
```

#### Student Management
```
GET    /api/students          # List all students
GET    /api/students/:id      # Get specific student
POST   /api/students          # Create new student
PUT    /api/students/:id      # Update student
DELETE /api/students/:id      # Delete student
```

### Environment Variables
```
APP_NAME=Student Information Service
PORT=3000
DB_HOST=postgres
DB_PORT=5432
DB_NAME=students_db
DB_USER=postgres
DB_PASSWORD=postgres123
FRONTEND_PORT=8080
```

### Docker Hub
- Backend: `docker.io/thao20112004/student-backend:latest`
- Frontend: `docker.io/thao20112004/student-frontend:latest`

### Git Workflow
- `main/master`: Production-ready code
- `develop`: Development branch
- `feature/*`: Feature-specific branches

### Student Information
- **Name**: Nguyễn Thảo
- **Student ID**: 20112004
- **Class**: Class 20112004
- **Docker Username**: thao20112004

### Contact & Repository
- **GitHub**: https://github.com/Thao-Nguyen2011/kiemtragiuaki
- **Docker Hub**: https://hub.docker.com/r/thao20112004
