# Project Work Log

<!-- LOG_ENTRIES_START -->

## [2026-12-01 07:06] ตั้งค่า Backend CORS/Render Blueprint และ Frontend `APP_CONFIG` สำหรับ Production

| คำสั่ง / สิ่งที่ถาม (Request) | สิ่งที่ทำ / ไฟล์ที่แก้ (Done & Files) | แตะ Backend / DB ไหม | เหตุผล / Trade-off | ผลตรวจ (Build / Test / Zero-Hardcode) |
| :--- | :--- | :--- | :--- | :--- |
| ต้องการโชว์ Backend จริงคู่กับหน้าเว็บ GitHub Pages | 1. แก้ [settings.py](file:///d:/DevProject/Project/khaojai-clean-arch-fastapi/backend/src/config/settings.py) เพิ่ม `https://suppapolntp-dev.github.io` ใน `CORS_ORIGINS` และเพิ่ม `field_validator` แปลง `postgres://`/`postgresql://` เป็น `postgresql+asyncpg://`<br>2. แก้ [Dockerfile](file:///d:/DevProject/Project/khaojai-clean-arch-fastapi/backend/Dockerfile) ให้ใช้ `${PORT:-8000}`<br>3. สร้าง [render.yaml](file:///d:/DevProject/Project/khaojai-clean-arch-fastapi/render.yaml) (Web Service Docker + PostgreSQL Free)<br>4. สร้าง [app.config.token.ts](file:///d:/DevProject/Project/khaojai-clean-arch-fastapi/frontend/src/app/core/config/app.config.token.ts) (`APP_CONFIG` InjectionToken) และเชื่อมใน [auth.service.ts](file:///d:/DevProject/Project/khaojai-clean-arch-fastapi/frontend/src/app/core/services/auth.service.ts) กับ [presentation.component.ts](file:///d:/DevProject/Project/khaojai-clean-arch-fastapi/frontend/src/app/features/presentation/pages/presentation/presentation.component.ts) | แตะ Backend (`settings.py`, `Dockerfile`, `render.yaml`) | ใช้ Render Blueprint ฟรี + GitHub Pages ฟรี โดยใช้ `APP_CONFIG` ตรวจ hostname อัตโนมัติ (GitHub Pages ชี้ไป `https://khaojai-clean-arch-api.onrender.com`, Localhost/Docker ยังใช้ `/api/v1` เดิม) | `pytest` ผ่าน 2/2, `npx ng build --configuration production --base-href /golang-clean-code-architecture/` ผ่าน (Exit 0), และ push `main` + `gh-pages` สำเร็จ |

## [2026-12-01 07:03] อธิบายสาเหตุ `405 Method Not Allowed` บน GitHub Pages

| คำสั่ง / สิ่งที่ถาม (Request) | สิ่งที่ทำ / ไฟล์ที่แก้ (Done & Files) | แตะ Backend / DB ไหม | เหตุผล / Trade-off | ผลตรวจ (Build / Test / Zero-Hardcode) |
| :--- | :--- | :--- | :--- | :--- |
| ถามสาเหตุ `POST https://suppapolntp-dev.github.io/api/v1/login 405 (Method Not Allowed)` | อธิบายว่า GitHub Pages เป็น Static Host ไม่รับ `POST` และไม่มี FastAPI Backend รันอยู่ พร้อมเสนอ 2 ทางเลือก (เปิด Preview Presentation หรือโฮสต์ Backend แยก) | ไม่มี | ตอบคำถามวิเคราะห์ปัญหา (Read-only) | `N/A (Read-only)` |

## [2026-12-01 06:58] ลบโฟลเดอร์ `src/` เก่าและอัปเดต `README.md`

| คำสั่ง / สิ่งที่ถาม (Request) | สิ่งที่ทำ / ไฟล์ที่แก้ (Done & Files) | แตะ Backend / DB ไหม | เหตุผล / Trade-off | ผลตรวจ (Build / Test / Zero-Hardcode) |
| :--- | :--- | :--- | :--- | :--- |
| ลบ `src/` (Go ต้นฉบับ) ออกจาก `main` และอัปเดต `README.md` ให้อ่านเข้าใจง่ายขึ้น | 1. ลบโฟลเดอร์ `src/` ที่ Root ทั้งหมด<br>2. อัปเดต [README.md](file:///d:/DevProject/Project/khaojai-clean-arch-fastapi/README.md) เพิ่มลิงก์ GitHub Pages, หมายเหตุ branch `go-original` และวิธีรันล่าสุด<br>3. Commit และ push ขึ้น `origin main` | ไม่มี | โค้ด Go ต้นฉบับถูกเก็บไว้ใน branch `go-original` แล้ว การลบ `src/` ออกจาก `main` ช่วยลดความสับสนและทำให้โครงสร้าง repo เหลือเฉพาะ FastAPI + Angular | `git push origin main` ผ่านเรียบร้อย |

## [2026-12-01 06:54] ตั้งค่า Deploy Frontend ขึ้น GitHub Pages และ Push โค้ด

| คำสั่ง / สิ่งที่ถาม (Request) | สิ่งที่ทำ / ไฟล์ที่แก้ (Done & Files) | แตะ Backend / DB ไหม | เหตุผล / Trade-off | ผลตรวจ (Build / Test / Zero-Hardcode) |
| :--- | :--- | :--- | :--- | :--- |
| นำโปรเจกต์ขึ้นโฮสต์โดเมนฟรี GitHub Pages (`suppapolntp-dev/golang-clean-code-architecture`) และ commit ไฟล์ที่แก้ค้างทั้งหมด | 1. Build Angular (`--base-href /golang-clean-code-architecture/`) พร้อมสร้าง `404.html` SPA fallback แล้ว deploy ผล build ขึ้น branch `gh-pages`<br>2. Commit รวมไฟล์แก้ค้าง (`backend/src/...`, `frontend/src/...`, `backend/tests/test_architecture_boundaries.py`) + `log.md` + `error.md` และ push ขึ้น `origin main` | ไม่มี (GitHub Pages โฮสต์เฉพาะ Static Frontend; ไฟล์ backend ที่แก้ค้างแค่ถูก commit/push ขึ้น repo ด้วย) | GitHub OAuth token บนเครื่องไม่มี `workflow` scope จึง push `.github/workflows/*` ไม่ได้ เลยเปลี่ยนมา deploy static build ขึ้น branch `gh-pages` โดยตรงแทน ซึ่งทำงานได้เหมือนกันและไม่ต้องแก้สิทธิ์ token | `npx ng build --configuration production --base-href /golang-clean-code-architecture/` ผ่าน (Exit 0, `dist/frontend/browser/index.html` = `True`, มีเพียง warning CSS budget 5.15kB / 7.77kB จากเพดาน 4kB) และ `git push` ผ่านทั้ง `main` และ `gh-pages` |
