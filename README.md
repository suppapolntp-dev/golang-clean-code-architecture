# Khaojai Clean Architecture — FastAPI & Angular

โปรเจกต์พอร์ตระบบ **Clean Architecture** จาก Go (GoFiber + GORM) มาเป็น **Python (FastAPI + Async SQLAlchemy 2.0 + PostgreSQL)** พร้อมหน้าเว็บ **Angular 19 Standalone** ที่ออกแบบตามธีม Khaojai IT และรวบรวมคำอธิบายโครงสร้างโค้ดไว้ในหน้า `/presentation/1` ถึง `/presentation/5`

> **หมายเหตุ:** โค้ด Go ต้นฉบับถูกเก็บไว้ใน branch [`go-original`](../../tree/go-original) ส่วน branch `main` เป็นเวอร์ชัน **FastAPI + Angular** เต็มรูปแบบ

---

## Live Preview (GitHub Pages)

- **Frontend Demo:** https://suppapolntp-dev.github.io/golang-clean-code-architecture/
  *(โฮสต์เฉพาะ Static Frontend — หากต้องการใช้งาน Login / Register / Live API Check ครบระบบ ให้รันผ่าน Docker ด้านล่าง)*

---

## 1. วิธีติดตั้งและรันด้วย Docker (แนะนำ)

```bash
docker compose up -d --build
```

เมื่อรันเสร็จแล้ว สามารถเข้าใช้งานได้ที่:
- **Frontend Web & Presentation:** `http://localhost:4200`
- **FastAPI Swagger Docs:** `http://localhost:8000/docs`
- **PostgreSQL:** `localhost:5433` (`user: postgres`, `password: postgres`, `db: khaojai_db`)

### บัญชีทดสอบ (Demo Account)
หลังเข้า `http://localhost:4200/login` สามารถสมัครสมาชิกใหม่ หรือใช้บัญชี Seed เริ่มต้นของระบบได้ทันที:
- **Email:** `demo@khaojai.ai`
- **Password:** `password123`

เมื่อเข้าสู่ระบบสำเร็จ ระบบจะพาไปยังหน้า **`/presentation/1`** เพื่อดูคำอธิบายสถาปัตยกรรมโค้ดทั้ง 5 หน้า

---

## 2. วิธีรันแบบ Local Development (ไม่ใช้ Docker)

### Backend (FastAPI)
```bash
cd backend
python -m venv .venv
# Windows PowerShell: .\.venv\Scripts\Activate.ps1
# macOS / Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn src.infrastructure.main:app --reload --port 8000
```

### Unit & Architecture Tests (Pytest — ไม่ต้องต่อ Database)
```bash
cd backend
pytest
```

### Frontend (Angular 19)
```bash
cd frontend
npm install
npm start
```
เปิดเบราว์เซอร์ไปที่ `http://localhost:4200` (Angular Dev Server จะส่ง `/api/*` ไปที่ `http://localhost:8000` ผ่าน `src/proxy.conf.json` อัตโนมัติ)

---

## 3. โครงสร้างโปรเจกต์

```text
├── backend/
│   ├── src/
│   │   ├── config/            # App settings & environment variables
│   │   ├── domain/            # Entities & Repository Interfaces (ABCs)
│   │   ├── usecases/          # Application Business Rules & Security Interfaces
│   │   ├── interface/         # FastAPI Routers, DI Dependencies, Postgres Repository
│   │   └── infrastructure/    # DB Connection, ORM Models, Bcrypt, JWT, FastAPI App
│   └── tests/                 # Unit tests (InMemoryUserRepository) & Architecture boundary tests
├── frontend/
│   ├── src/app/core/          # AuthService (Signals), Guards, Bearer Interceptor
│   ├── src/app/features/auth/ # หน้า Login & Register
│   └── src/app/features/presentation/ # สไลด์อธิบายโครงสร้างโค้ด 5 หน้า (/presentation/1..5)
└── docker-compose.yml
```
