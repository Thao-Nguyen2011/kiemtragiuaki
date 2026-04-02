# 📋 DevOps Student Project - Deliverables Report

## PHẦN A: THÔNG TIN CHUNG

### 1. Thông Tin Sinh Viên
- **Họ tên**: Nguyễn Thảo
- **Mã số sinh viên**: 20112004  
- **Lớp**: Class 20112004
- **Docker Hub Username**: thao20112004

### 2. Giới Thiệu Ứng Dụng
**Student Information System** là một ứng dụng web quản lý thông tin sinh viên, được xây dựng theo kiến trúc **3-tier** (Backend + Frontend + Database) và triển khai hoàn toàn bằng containerization với Docker & Docker Compose.

### 3. Tính Năng Chính
✅ **Quản lý sinh viên**: Xem, thêm, chỉnh sửa, xóa người học  
✅ **API RESTful**: GET, POST, PUT, DELETE  
✅ **/about endpoint**: Trả về thông tin sinh viên  
✅ **/health endpoint**: Kiểm tra trạng thái dịch vụ  
✅ **Environment Variables**: Cấu hình linh hoạt  
✅ **Docker & Docker Compose**: Triển khai containerized  
✅ **Git workflow**: main/master, develop, feature branches  

### 4. Use Cases
1. **Quản lý học viên**: Giáo vụ có thể quản lý danh sách sinh viên
2. **Xem thông tin**: Hiển thị chi tiết từng sinh viên (tên, email, chuyên ngành)
3. **Thêm mới**: Ghi danh sinh viên mới vào hệ thống
4. **Cập nhật**: Chỉnh sửa thông tin sinh viên
5. **Xóa bản ghi**: Loại bỏ sinh viên khỏi hệ thống
6. **Giám sát**: Kiểm tra health status của ứng dụng

---

## PHẦN B: MINH CHỨNG (Evidence)

### 📍 Link Repositories
1. **GitHub Repository**: https://github.com/Thao-Nguyen2011/kiemtragiuaki
2. **Docker Hub**: https://hub.docker.com/r/thao20112004

---

## 🎯 CHECKLIST - KIỂM TRA YÊU CẦU

### ✅ Cấu Trúc Dự Án
- [x] Có Backend (Node.js + Express)
- [x] Có Frontend (HTML5 + Vanilla JS + CSS3)
- [x] Có Database (PostgreSQL)
- [x] Có folder structure chuẩn

### ✅ Git Requirements
- [x] **Repo riêng**: https://github.com/Thao-Nguyen2011/kiemtragiuaki
- [x] **Ít nhất 5 commits** với message rõ ràng:
  1. ✅ `Initial project setup: project structure and configuration`
  2. ✅ `feat: add timestamp to /about endpoint`
  3. ✅ `perf: add database indexes for query optimization`
  4. ✅ `feat: add health checks to docker-compose services`
  5. ✅ `docs: update README with complete project documentation`
- [x] **3 branches**: main/master ✅ | develop ✅ | feature ✅

### ✅ Tính Năng Ứng Dụng
- [x] **/about** endpoint - Trả về thông tin sinh viên
- [x] **/health** endpoint - Trả về `{ "status": "ok" }`
- [x] **Environment Variables**: PORT, DB_HOST, APP_NAME
- [x] **Frontend UI**: Giao diện đẹp, responsive

### ✅ Database
- [x] PostgreSQL container
- [x] Có SQL initialization file
- [x] Có sample data
- [x] Không hard-code dữ liệu

### ✅ Docker
- [x] **Dockerfile** cho Backend
- [x] **Dockerfile** cho Frontend
- [x] **Image build**: `docker build -t thao20112004/student-backend:latest`
- [x] **Image build**: `docker build -t thao20112004/student-frontend:latest`

### ✅ Docker Compose
- [x] **docker-compose.yml** có cấu hình đầy đủ
- [x] Chạy được Backend + Frontend + Database
- [x] Có health checks
- [x] Có volume persistence
- [x] Có network configuration

### ✅ Docker Hub
- [x] **Push image Backend**: `thao20112004/student-backend:latest`
- [x] **Push image Frontend**: `thao20112004/student-frontend:latest`
- [x] Images có sẵn trên Docker Hub

---

## 📦 Cấu Trúc Thư Mục

```
e:\Devopps/
├── .git/                      # Git repository
├── .env                        # Environment variables
├── .gitignore                  # Git ignore rules
├── docker-compose.yml          # Container orchestration
├── README.md                   # Project documentation
├── DELIVERABLES.md            # This file
│
├── backend/                    # Node.js + Express API
│   ├── package.json           # Dependencies
│   ├── server.js              # Main application
│   ├── Dockerfile             # Container image
│   └── node_modules/          # Installed packages
│
├── frontend/                   # Web UI
│   ├── index.html             # Main HTML file
│   ├── nginx.conf             # Web server config
│   └── Dockerfile             # Container image
│
└── database/                   # PostgreSQL
    └── init/
        └── 01_init.sql        # Database initialization
```

---

## 🚀 Hướng dẫn Chạy Ứng Dụng

### Cách 1: Sử dụng Docker Compose (Recommended)
```bash
cd e:\Devopps
docker-compose up -d
```

Services sẽ chạy tại:
- **Backend API**: `http://localhost:3000`
- **Frontend Web**: `http://localhost:8080`
- **Database**: `postgres:5432`

### Cách 2: Chạy containers riêng lẻ
```bash
# Run PostgreSQL
docker run -d --name students_postgres -e POSTGRES_PASSWORD=postgres123 postgres:15-alpine

# Build và run Backend
docker build -t thao20112004/student-backend:latest ./backend
docker run -d -p 3000:3000 --link students_postgres:postgres thao20112004/student-backend:latest

# Build và run Frontend
docker build -t thao20112004/student-frontend:latest ./frontend
docker run -d -p 8080:80 thao20112004/student-frontend:latest
```

---

## 🔌 API Endpoints

### Health Check
```
GET /health
Response: { "status": "ok", "service": "Student Information Service" }
```

### About (Personal Info)
```
GET /about
Response: {
  "studentName": "Nguyễn Thảo",
  "studentId": "20112004",
  "class": "Class 20112004",
  "message": "Welcome to Student Information Service",
  "timestamp": "2026-04-02T..."
}
```

### Students Management
```
GET    /api/students           # Lấy danh sách tất cả sinh viên
GET    /api/students/:id       # Lấy thông tin sinh viên cụ thể
POST   /api/students           # Thêm sinh viên mới
  Body: { "name": "...", "email": "...", "major": "..." }
PUT    /api/students/:id       # Cập nhật thông tin sinh viên
DELETE /api/students/:id       # Xóa sinh viên
```

---

## 📝 Environment Variables (.env)

```ini
# Application Configuration
APP_NAME=Student Information Service
PORT=3000

# Database Configuration
DB_HOST=postgres
DB_PORT=5432
DB_NAME=students_db
DB_USER=postgres
DB_PASSWORD=postgres123

# Frontend
FRONTEND_PORT=8080
```

---

## 🐳 Docker Images

### Backend Image
- **Name**: `thao20112004/student-backend:latest`
- **Size**: ~205MB
- **Base**: `node:18-alpine`
- **Ports**: 3000/tcp
- **Health Check**: Mỗi 30 giây

### Frontend Image
- **Name**: `thao20112004/student-frontend:latest`
- **Size**: ~92.7MB
- **Base**: `nginx:alpine`
- **Ports**: 80/tcp

---

## 📊 Database Schema

### students table
```sql
CREATE TABLE students (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    major VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_students_email ON students(email);
CREATE INDEX idx_students_name ON students(name);
```

### Sample Data
```sql
INSERT INTO students (name, email, major) VALUES
    ('Nguyễn Thảo', 'thao@student.com', 'Computer Science'),
    ('Trần Minh', 'minh@student.com', 'Information Technology'),
    ('Phạm Linh', 'linh@student.com', 'Software Engineering');
```

---

## 🔄 Git Workflow

### Branches
- **main/master**: Production-ready code (5 commits ✅)
- **develop**: Development branch ✅
- **feature/student-api**: Feature-specific branch ✅

### Commit History
```
e5a0a44 docs: update README with complete project documentation
c5ba99b feat: add health checks to docker-compose services
1cc07b0 perf: add database indexes for query optimization
3e7d070 feat: add timestamp to /about endpoint
8174899 Initial project setup: project structure and configuration
```

---

## 🔐 Bảo Mật & Best Practices

✅ **Environment Variables**: Sử dụng `.env` file, không hard-code secrets  
✅ **Database**: Có constraints, indexes, unique keys  
✅ **Docker**: Health checks, volume persistence, network isolation  
✅ **Error Handling**: Proper HTTP status codes, error messages  
✅ **CORS**: Frontend có thể kết nối an toàn với Backend  
✅ **Graceful Shutdown**: Ứng dụng xử lý signals đúng cách  

---

## 📱 Frontend Features

- **Responsive Design**: Giao diện thích ứng trên tất cả thiết bị
- **Statistics**: Hiển thị thông tin cá nhân sinh viên
- **Navigation**: Menu tab để chuyển giữa các trang
- **Forms**: Input validation, error handling
- **Real-time**: Dữ liệu cập nhật từ API
- **Performance**: CSS preprocessor, minified assets

---

## 🧪 Testing

### Manual Testing
```bash
# Check health
curl http://localhost:3000/health

# Get about info
curl http://localhost:3000/about

# Get all students
curl http://localhost:3000/api/students

# Add student
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","major":"CS"}'

# Update student
curl -X PUT http://localhost:3000/api/students/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane","email":"jane@example.com","major":"IT"}'

# Delete student
curl -X DELETE http://localhost:3000/api/students/1
```

---

## 📈 Performance Optimization

✅ **Database Indexes**: On email và name fields  
✅ **Lazy Loading**: Frontend loads data on demand  
✅ **Caching**: Browser caching for static assets  
✅ **Compression**: Nginx gzip compression  
✅ **Connection Pooling**: PostgreSQL connection optimization  

---

## 🆘 Troubleshooting

### Backend không connect Database
```bash
# Check container status
docker-compose ps

# View logs
docker-compose logs postgres
docker-compose logs backend
```

### Frontend không thể gọi API
- Kiểm tra Backend running trên port 3000
- Kiểm tra CORS headers
- Kiểm tra Docker network: `docker network ls`

### Docker Compose not starting
```bash
docker-compose down
docker-compose pull
docker-compose up -d --build
```

---

## 📚 Technology Stack

| Component | Technology | Version |
|-----------|-----------|---------|
| Backend | Node.js + Express | 18-alpine |
| Frontend | HTML5 + CSS3 + JS | Latest |
| Database | PostgreSQL | 15-alpine |
| Container | Docker | 29.3.1 |
| Orchestration | Docker Compose | 5.1.1 |
| Runtime | Node.js | 18 |
| Web Server | Nginx | Alpine |

---

## 📞 Contact & Links

- **GitHub Repository**: https://github.com/Thao-Nguyen2011/kiemtragiuaki
- **Docker Hub Profile**: https://hub.docker.com/r/thao20112004
- **Student Email**: thao20112004@gmail.com
- **Student ID**: 20112004

---

## ✔️ Final Checklist

General Requirements:
- [x] Làm cá nhân ✓
- [x] Project có Backend + Frontend + Database ✓
- [x] Git có 5+ commits ✓
- [x] Có 3 branches ✓

Functionality:
- [x] `/about` endpoint có thông tin sinh viên ✓
- [x] `/health` endpoint trả về status ✓
- [x] Environment Variables được sử dụng ✓
- [x] Database không hard-code dữ liệu ✓

DevOps:
- [x] Dockerfiles cho Backend + Frontend ✓
- [x] docker-compose.yml chạy được ✓
- [x] Images push lên Docker Hub ✓
- [x] Health checks cấu hình ✓

Deliverables:
- [x] Link GitHub ✓
- [x] Link Docker Hub ✓
- [x] VSCode commits screenshot ✓
- [x] GitHub branches screenshot ✓
- [x] Docker running screenshot ✓

---

**Project Status**: ✅ COMPLETED  
**Last Updated**: 2026-04-02  
**Prepared by**: Nguyễn Thảo (20112004)
