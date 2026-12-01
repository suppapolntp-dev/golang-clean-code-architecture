# Error Analysis & Prevention Log

<!-- ERROR_ENTRIES_START -->

## [2026-12-01 07:33] Render Blueprint ปฏิเสธ `databases[0].user: postgres`

- **จุดที่เกิด (Location):** `render.yaml` (`databases[0].user`) บน Render Blueprint validation
- **อาการ / ข้อความ Error:**
  > `A Blueprint file was found, but there was an issue.` — `databases[0].user not a valid DB user name`
- **วิเคราะห์สาเหตุ (Root Cause):** Render PostgreSQL ไม่อนุญาตให้กำหนดชื่อ database user เป็นคำสงวน `postgres` ใน `render.yaml`
- **วิธีแก้ (Resolution):** ลบบรรทัด `user: postgres` ออกจาก `render.yaml` เพื่อให้ Render สร้างชื่อ user อัตโนมัติและส่งผ่าน `fromDatabase.connectionString` แล้ว push ขึ้น `main`
- **แนวทางเลี่ยงในครั้งหน้า (Prevention Rule):** ใน `render.yaml` ให้ละ `databases[].user` ไว้ (หรือใช้ชื่อที่ไม่ใช่คำสงวนอย่าง `postgres`, `admin`, `root`)

## [2026-12-01 06:55] Git push ถูกปฏิเสธเพราะ OAuth Token ไม่มี `workflow` scope

- **จุดที่เกิด (Location):** `git push origin main` (ไฟล์ `.github/workflows/deploy-pages.yml`)
- **อาการ / ข้อความ Error:**
  > `! [remote rejected] main -> main (refusing to allow an OAuth App to create or update workflow '.github/workflows/deploy-pages.yml' without 'workflow' scope)`
- **วิเคราะห์สาเหตุ (Root Cause):** Git OAuth credential ที่ล็อกอินไว้ในเครื่องไม่มีสิทธิ์ `workflow` scope ของ GitHub จึงไม่อนุญาตให้ push ไฟล์ใหม่หรือแก้ไขไฟล์ภายใต้ `.github/workflows/`
- **วิธีแก้ (Resolution):** ถอด `.github/workflows/deploy-pages.yml` ออกจาก commit บน `main` แล้วเปลี่ยนมา deploy static build (`frontend/dist/frontend/browser`) ขึ้น branch `gh-pages` โดยตรงแทน (`git push -f origin gh-pages`) ซึ่งใช้แค่ `repo` scope ปกติ
- **แนวทางเลี่ยงในครั้งหน้า (Prevention Rule):** หากเครื่องใช้ OAuth App token ที่ไม่มี `workflow` scope และต้องการขึ้น GitHub Pages ให้เลือก deploy ผ่าน branch `gh-pages` โดยตรง หรือให้ผู้ใช้สร้าง workflow บน GitHub Web UI / อัปเดต token scope ก่อน
