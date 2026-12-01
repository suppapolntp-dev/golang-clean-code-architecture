# Project Work Log

<!-- LOG_ENTRIES_START -->

## [2026-12-01 16:59] Deploy Backend บน Render สำเร็จ และย้าย Frontend GitHub Pages ไปชี้ Render 24 ชม.

| คำสั่ง / สิ่งที่ถาม (Request) | สิ่งที่ทำ / ไฟล์ที่แก้ (Done & Files) | แตะ Backend / DB ไหม | เหตุผล / Trade-off | ผลตรวจ (Build / Test / Zero-Hardcode) |
| :--- | :--- | :--- | :--- | :--- |
| Deploy Backend บน Render และต่อเข้า GitHub Pages | 1. สร้าง `khaojai-clean-arch-api` (Docker Free) เชื่อม `khaojai-db` (PostgreSQL Free) บน Render -> Live ที่ `https://khaojai-clean-arch-api.onrender.com`<br>2. อัปเดต [app.config.token.ts](file:///d:/DevProject/Project/khaojai-clean-arch-fastapi/frontend/src/app/core/config/app.config.token.ts) ชี้ไปที่ Render URL แทน Tunnel<br>3. Build Angular และ push ขึ้น `main` กับ `gh-pages` | บน Render (`khaojai-db` + `khaojai-clean-arch-api`) | ออนไลน์ตลอด 24 ชม. แม้ปิดเครื่องผู้ใช้ (Render Free Tier จะ sleep หลังไม่มีการใช้งาน 15 นาที รอบแรกรอปลุก ~30–50 วิ) | `GET /api/v1/` (`database: connected`, `2.07ms`) และ `POST /api/v1/login` (`demo@khaojai.ai`) คืน `200 OK`; `ng build` + `git push` `main` และ `gh-pages` ผ่าน |

## [2026-12-01 07:32] Commit และ Push README.md ขึ้น branch main

| คำสั่ง / สิ่งที่ถาม (Request) | สิ่งที่ทำ / ไฟล์ที่แก้ (Done & Files) | แตะ Backend / DB ไหม | เหตุผล / Trade-off | ผลตรวจ (Build / Test / Zero-Hardcode) |
| :--- | :--- | :--- | :--- | :--- |
| "push เลย" | อัปเดต [log.md](file:///d:/DevProject/Project/khaojai-clean-arch-fastapi/log.md) และ commit + push [README.md](file:///d:/DevProject/Project/khaojai-clean-arch-fastapi/README.md) กับ [log.md](file:///d:/DevProject/Project/khaojai-clean-arch-fastapi/log.md) ขึ้น `origin/main` | ไม่มี | เผยแพร่สรุปสถาปัตยกรรมหน้า Presentation 1–5 บนหน้าแรกของ GitHub Repository | `git push origin main` สำเร็จ |

## [2026-12-01 07:31] อัปเดต README.md เพิ่มสรุปสถาปัตยกรรมจากหน้า Presentation 1–5

| คำสั่ง / สิ่งที่ถาม (Request) | สิ่งที่ทำ / ไฟล์ที่แก้ (Done & Files) | แตะ Backend / DB ไหม | เหตุผล / Trade-off | ผลตรวจ (Build / Test / Zero-Hardcode) |
| :--- | :--- | :--- | :--- | :--- |
| แก้ `README.md` ตามหน้า Presentation เผื่อผู้อ่านไม่เข้าเว็บ | เพิ่มหมวด **4. สถาปัตยกรรมระบบ (สรุปจากหน้า Presentation 1–5)** ใน [README.md](file:///d:/DevProject/Project/khaojai-clean-arch-fastapi/README.md) โดยถอดเนื้อหาจาก `SLIDES` ใน [presentation.component.ts](file:///d:/DevProject/Project/khaojai-clean-arch-fastapi/frontend/src/app/features/presentation/pages/presentation/presentation.component.ts) ครบทั้ง 5 หน้า | ไม่มี | ให้ผู้อ่านบน GitHub เข้าใจโครงสร้าง Clean Architecture, การพอร์ตจาก Go, Request Lifecycle, DB Schema/JWT และ Testing/Docker ได้ทันทีโดยไม่ต้องเปิดเว็บ | ตรวจทานเนื้อหาเทียบกับ `SLIDES` ใน `presentation.component.ts` ครบทั้ง 5 หน้า (งานเอกสาร ไม่กระทบโค้ด) |

## [2026-12-01 07:28] ลบกล่อง Live Flow Simulator ออกจากหน้า Presentation

| คำสั่ง / สิ่งที่ถาม (Request) | สิ่งที่ทำ / ไฟล์ที่แก้ (Done & Files) | แตะ Backend / DB ไหม | เหตุผล / Trade-off | ผลตรวจ (Build / Test / Zero-Hardcode) |
| :--- | :--- | :--- | :--- | :--- |
| ลบส่วน `LIVE FLOW SIMULATOR` (`/profile`, `/health`, `Run Live Request Trace`) ออกจากหน้า Presentation | ลบ markup, signals, methods และ CSS ของ Live Flow Simulator ใน [presentation.component.html](file:///d:/DevProject/Project/khaojai-clean-arch-fastapi/frontend/src/app/features/presentation/pages/presentation/presentation.component.html), [presentation.component.ts](file:///d:/DevProject/Project/khaojai-clean-arch-fastapi/frontend/src/app/features/presentation/pages/presentation/presentation.component.ts), [presentation.component.scss](file:///d:/DevProject/Project/khaojai-clean-arch-fastapi/frontend/src/app/features/presentation/pages/presentation/presentation.component.scss) แล้ว build + push `main` และ `gh-pages` | ไม่มี | ตามความต้องการของผู้ใช้เพื่อลดความรกของหน้า Presentation | `ng build` ผ่าน (Exit 0) และ push `main` + `gh-pages` สำเร็จ |

## [2026-12-01 07:23] ชี้แจงการทำงานของ Tunnel vs Cloud Hosting (Render)

| คำสั่ง / สิ่งที่ถาม (Request) | สิ่งที่ทำ / ไฟล์ที่แก้ (Done & Files) | แตะ Backend / DB ไหม | เหตุผล / Trade-off | ผลตรวจ (Build / Test / Zero-Hardcode) |
| :--- | :--- | :--- | :--- | :--- |
| ถามว่าต้องเปิดเครื่องตลอดไหมสำหรับ Tunnel หรือ GitHub เปิดให้ | อธิบายว่า GitHub ไม่รัน Backend ให้; Tunnel ต้องเปิดเครื่อง+Docker+cloudflared เอง ส่วนถ้าจะให้รัน 24 ชม. ต้องกด Deploy [render.yaml](file:///d:/DevProject/Project/khaojai-clean-arch-fastapi/render.yaml) บน Render.com | ไม่มี | ตอบคำถามชี้แจงสถาปัตยกรรม (Read-only) | `N/A (Read-only)` |

## [2026-12-01 07:22] ยืนยันการทำงานจริงของ GitHub Pages + Cloudflare Tunnel Login API

| คำสั่ง / สิ่งที่ถาม (Request) | สิ่งที่ทำ / ไฟล์ที่แก้ (Done & Files) | แตะ Backend / DB ไหม | เหตุผล / Trade-off | ผลตรวจ (Build / Test / Zero-Hardcode) |
| :--- | :--- | :--- | :--- | :--- |
| แจ้งว่ายังเข้าไม่ได้ | ตรวจสอบสถานะ `task-137` (`cloudflared` RUNNING), ยิงทดสอบ `POST /api/v1/login` ผ่าน Tunnel และตรวจ bundle บน GitHub Pages | ไม่มี | ยืนยันว่าทั้ง Tunnel และ GitHub Pages อัปเดตเป็นเวอร์ชันล่าสุดแล้ว (ฝั่งผู้ใช้ต้อง Hard Refresh `Ctrl+Shift+R`) | `POST https://qld-ping-bold-decorating.trycloudflare.com/api/v1/login` คืน `200 OK` และ GitHub Pages เสิร์ฟ `main-KQFOEYT7.js` (`200 OK`) |

## [2026-12-01 07:19] เปิด Cloudflare Quick Tunnel และเชื่อม Frontend GitHub Pages เข้า Backend จริง

| คำสั่ง / สิ่งที่ถาม (Request) | สิ่งที่ทำ / ไฟล์ที่แก้ (Done & Files) | แตะ Backend / DB ไหม | เหตุผล / Trade-off | ผลตรวจ (Build / Test / Zero-Hardcode) |
| :--- | :--- | :--- | :--- | :--- |
| รัน Backend + Tunnel ให้ใช้งานจริงบน GitHub Pages ทันที | 1. เพิ่ม `https://suppapolntp-dev.github.io` ใน `CORS_ORIGINS` ของ [docker-compose.yml](file:///d:/DevProject/Project/khaojai-clean-arch-fastapi/docker-compose.yml) และ rebuild `backend`<br>2. ติดตั้ง `cloudflared` และเปิด Tunnel `https://qld-ping-bold-decorating.trycloudflare.com` -> `http://localhost:8000`<br>3. อัปเดต [app.config.token.ts](file:///d:/DevProject/Project/khaojai-clean-arch-fastapi/frontend/src/app/core/config/app.config.token.ts) ชี้ไปที่ Tunnel URL แล้ว build + push `main` และ `gh-pages` | แตะ Docker Compose (`CORS_ORIGINS`) | ใช้งานได้จริงทันทีโดยไม่ต้องสมัครโฮสต์ภายนอก แต่ Backend จะออนไลน์เฉพาะตอนเปิดเครื่อง + Docker + Tunnel อยู่ | Tunnel `/api/v1/` ตอบ `200 OK` (`database: connected`, `3.83ms`), `ng build` และ `git push` `main` + `gh-pages` ผ่าน |

## [2026-12-01 07:13] เสนอทางเลือกเปิดใช้งาน Backend จริง (Render.com vs Cloudflare Quick Tunnel)

| คำสั่ง / สิ่งที่ถาม (Request) | สิ่งที่ทำ / ไฟล์ที่แก้ (Done & Files) | แตะ Backend / DB ไหม | เหตุผล / Trade-off | ผลตรวจ (Build / Test / Zero-Hardcode) |
| :--- | :--- | :--- | :--- | :--- |
| "ทำให้ได้ไหม" (พิมพ์ลืมเปลี่ยนภาษา `me,shwfhws,`) | ชี้แจงข้อจำกัดการล็อกอิน Render แทนผู้ใช้ และเสนอ 2 ทางเลือก (สมัคร/กด Apply บน Render.com เอง vs ให้รัน Docker + Cloudflare Quick Tunnel บนเครื่องทันที) | ไม่มี | ตอบคำถาม/เสนอทางเลือก (Read-only) | `N/A (Read-only)` |

## [2026-12-01 07:11] ตรวจพบ `404 Not Found` จาก Render URL (ยังไม่ได้ Deploy หรือ URL ไม่ตรง)

| คำสั่ง / สิ่งที่ถาม (Request) | สิ่งที่ทำ / ไฟล์ที่แก้ (Done & Files) | แตะ Backend / DB ไหม | เหตุผล / Trade-off | ผลตรวจ (Build / Test / Zero-Hardcode) |
| :--- | :--- | :--- | :--- | :--- |
| แจ้ง Error CORS + 404 ตอนกด Login บน GitHub Pages | ทดสอบยิง `https://khaojai-clean-arch-api.onrender.com/api/v1/` พบว่าตอบ `404 Not Found` จึงแจ้งให้ผู้ใช้ Deploy Blueprint บน Render หรือส่ง URL จริงที่ Render สร้างให้มาอัปเดต | ไม่มี | วิเคราะห์สาเหตุจากหน้างาน (Read-only) | `Invoke-WebRequest` คืน `(404) Not Found` |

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
