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

---

## 4. สถาปัตยกรรมระบบ (สรุปจากหน้า Presentation 1–5)

เนื้อหาส่วนนี้สรุปมาจากหน้า `/presentation/1` ถึง `/presentation/5` สำหรับผู้ที่อ่านจาก GitHub โดยตรง

### หน้า 1: 4-Layer Clean Architecture & Dependency Rule
แยกโค้ดออกเป็น 4 ชั้นชัดเจน โดยชั้นในสุดไม่ผูกกับ FastAPI หรือ SQLAlchemy เลย ทำให้เปลี่ยน Framework หรือ Database ได้โดยไม่กระทบ Business Logic:

| Layer | หน้าที่หลัก | คำอธิบายเชิงลึก | ไฟล์อ้างอิง |
| :--- | :--- | :--- | :--- |
| **01 · `domain/`** | **Entities & Repository ABC** — นิยาม `UserEntity`, Request/Response DTO และ `IUserRepository` (ABC) โดยไม่มี import ของ FastAPI หรือ DB | เปรียบเหมือนพิมพ์เขียวของข้อมูลผู้ใช้และกติกาหลักของระบบ แยกขาดจากเครื่องมือภายนอกทั้งหมด | `backend/src/domain/entities/user.py`<br>`backend/src/domain/repositories/user_repository.py` |
| **02 · `usecases/`** | **Application Business Rules** — `UserUsecase` รวมกฎ `register`, `login`, `refresh_token`, `logout` และ `get_user_profile` โดยพึ่งแค่ `domain/` | ศูนย์รวมขั้นตอนการทำงานหลัก เช่น ห้ามสมัครด้วยอีเมลซ้ำ ตรวจรหัสผ่านก่อนเข้าใช้งาน และจัดเก็บ Token ให้เรียบร้อย | `backend/src/usecases/user_usecase.py` |
| **03 · `interface/`** | **Adapters & Handlers** — `user_router.py` รับ HTTP Request และ `PostgresUserRepository` แปลง ORM Model ↔ Domain Entity | ทำหน้าที่เหมือนพนักงานต้อนรับและล่ามแปลภาษา รับคำขอจากหน้าเว็บส่งต่อให้ UseCase และแปลงข้อมูลก่อนบันทึกลง DB | `backend/src/interface/handlers/user_router.py`<br>`backend/src/interface/repositories/postgres_user_repository.py` |
| **04 · `infrastructure/`** | **Frameworks & Drivers** — รวม SQLAlchemy Async Engine, `BcryptPasswordHasher`, `JWTTokenProvider` และ FastAPI App Setup | ส่วนของเครื่องมือและระบบหลังบ้านจริงทั้งหมด ทั้งตัวเชื่อมต่อฐานข้อมูล ระบบเข้ารหัส และตัวเปิดให้บริการ API | `backend/src/infrastructure/main.py` |

---

### หน้า 2: Porting GoFiber to FastAPI & SOLID Improvements
พอร์ตโครงสร้างจาก **GoFiber + GORM** สู่ **Python FastAPI + Async SQLAlchemy 2.0** พร้อมยกระดับการแยก Interface ใน UseCase ให้คลีนกว่าต้นฉบับ:

- **1-to-1 Layer Mapping (`src/` → `backend/src/`):** เทียบชั้น `config`, `domain`, `usecases`, `interface`, `infrastructure` จากโปรเจกต์ Go ต้นฉบับมาครบทุกส่วน เพื่อให้ทีมงานเดิมเปิดอ่านแล้วเข้าใจตำแหน่งของงานแต่ละชิ้นได้ทันที
- **SOLID · DIP (`IPasswordHasher` & `ITokenProvider`):** สกัด Interface ใน `backend/src/usecases/security.py` แทนการเรียก bcrypt และ JWT ตรงๆ ใน UseCase แบบโค้ด Go เดิม ทำให้ถอดเปลี่ยนวิธีเข้ารหัสหรือ Token Provider ได้ทันทีโดยไม่กระทบ Business Logic
- **Async I/O (`FastAPI` + `asyncpg`):** เปลี่ยนจาก sync GORM เป็น `AsyncSession` + `asyncpg` (`backend/src/infrastructure/database/connection.py`) รองรับการทำงานแบบ non-blocking เต็มรูปแบบ รับคำขอพร้อมกันได้ลื่นไหลขึ้น
- **Type Safety (Pydantic v2 + `Mapped[]`):** ตรวจสอบ Input/Output ด้วย Pydantic v2 และใช้ SQLAlchemy 2.0 `Mapped` types (`backend/src/infrastructure/database/models.py`) คัดกรองข้อมูลตั้งแต่หน้าประตูก่อนส่งเข้าฐานข้อมูล

---

### หน้า 3: Request Lifecycle & Dependency Injection
เส้นทางของ 1 Request ตั้งแต่รับ HTTP เข้ามาจนถึง Database โดยใช้ FastAPI `Depends()` ประกอบร่าง Dependency จากชั้นนอกเข้าสู่ชั้นใน:

1. **Router (`backend/src/interface/handlers/user_router.py`):** รับ HTTP Payload, ตรวจรูปแบบด้วย Pydantic และส่งต่อให้ `UserUsecase` ผ่าน `Depends(get_user_usecase)`
2. **Wiring (`backend/src/interface/handlers/dependencies.py`):** ฉีด `PostgresUserRepository`, `BcryptPasswordHasher` และ `JWTTokenProvider` เข้าสู่ `UserUsecase`
3. **UseCase (`backend/src/usecases/user_usecase.py`):** รัน Business Rules เช่น เช็กอีเมลซ้ำ, Verify รหัสผ่าน และโยน `DomainError` เมื่อผิดเงื่อนไข
4. **Error Handler (`backend/src/infrastructure/main.py`):** ดัก `DomainError` แปลงเป็น JSON มาตรฐาน `{ "status": "error", "error": { "code", "message" } }` อัตโนมัติ

---

### หน้า 4: Database Schema & Stateful JWT Flow
ออกแบบฐานข้อมูล PostgreSQL 3 ตาราง และเก็บ Token ลงฐานข้อมูลเพื่อรองรับการทำ **Token Rotation** และการเพิกถอนสิทธิ์เมื่อ Logout:

- **Table `users` (`backend/src/infrastructure/database/models.py`):** Core Account Store เก็บ `id`, `email` (unique index), `password` (bcrypt hash), `first_name`, `last_name` และ timestamps
- **Table `user_permissions` (`backend/src/interface/repositories/postgres_user_repository.py`):** Role & Access Mapping ผูก FK `user_id` แบบ `CASCADE` และกำหนดสิทธิ์เริ่มต้น `"user"` ให้บัญชีใหม่ทันทีตอนสมัคร
- **Table `user_tokens` (`backend/src/usecases/user_usecase.py`):** เก็บ `access` และ `refresh` token เพื่อตรวจสอบตอนเรียก `/refresh-token` และลบทิ้งเมื่อ `/logout` ป้องกันการนำ Token เก่ากลับมาใช้ซ้ำ
- **Auth Guard (`get_current_user_id` ใน `backend/src/interface/handlers/dependencies.py`):** ตรวจสอบ Bearer JWT, เช็ก `type="access"` และยืนยันว่า Token ยังอยู่ใน DB ก่อนอนุญาตเข้า `/profile`

---

### หน้า 5: Unit Testing Proof & Full-Stack Deployment
พิสูจน์ผลลัพธ์ของ Clean Architecture ด้วย Unit Test ที่รันได้ทันทีโดยไม่ต้องต่อ PostgreSQL พร้อม Container สำหรับรันครบทั้งระบบ:

- **Unit Test ด้วย `pytest` (`backend/tests/test_user_usecase.py`):** ใช้ `InMemoryUserRepository`, `FakeHasher` และ `FakeTokenProvider` เทสต์กฎธุรกิจได้ในเสี้ยววินาทีโดยไม่ต้องต่อ DB จริง
- **Frontend (`frontend/src/app/core/services/auth.service.ts`):** Angular 19 Standalone ใช้ Signals-first `AuthService`, Functional Guards/Interceptor และธีม Split-Card ของ Khaojai IT
- **Docker Compose (`docker-compose.yml`):** รัน `db` (PostgreSQL 16 พร้อม healthcheck) + `backend` (FastAPI port `8000`) + `frontend` (Angular Nginx port `4200`) ด้วยคำสั่งเดียว
- **Nginx Reverse Proxy & SPA Fallback (`frontend/nginx.conf`):** ส่ง `/api/*` ไปหา `backend:8000` และ fallback SPA route เพื่อให้รีเฟรชหน้า `/presentation/*` ได้ไม่ติด 404
