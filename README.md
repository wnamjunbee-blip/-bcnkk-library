# เว็บห้องสมุด วิทยาลัยพยาบาลบรมราชชนนี ขอนแก่น (พร้อมแผนผัง 3 มิติ)

- `index.html` – เว็บไซต์ฉบับสาธารณะ (ไม่มีชื่อนักศึกษา) ขนาดเล็ก รูปภาพทั้งหมดอยู่ในโฟลเดอร์ `img/` ต้องวางไว้คู่กับไฟล์ HTML เสมอ
- `library-map-3d.html` – แผนผัง 3 มิติแบบแยกเดี่ยว
- `line-broadcast.gs`, `stats-collector.gs` – Google Apps Script (ไม่บังคับ) สำหรับส่ง LINE และเก็บสถิติ

Deploy: เป็นไฟล์ static ใช้ nginx/Apache หรือ static hosting ก็ได้ (ต้องเป็น https ถ้าจะทำ Web Push)
ห้ามใส่ token/รหัสลับในไฟล์เหล่านี้
