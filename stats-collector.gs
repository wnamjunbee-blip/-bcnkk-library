/**
 * ตัวรับสถิติการเข้าใช้ห้องสมุด (Google Apps Script) — บันทึกลง Google Sheet
 *
 * วิธีติดตั้ง
 * 1) สร้าง Google Sheet ใหม่ (เช่น "สถิติการเข้าใช้ห้องสมุด")
 * 2) เมนู ส่วนขยาย (Extensions) > Apps Script แล้ววางโค้ดนี้แทนของเดิม
 * 3) กด ทำให้ใช้งานได้ (Deploy) > การทำให้ใช้งานได้รายการใหม่ > ประเภท "เว็บแอป"
 *    - เรียกใช้ในฐานะ: ฉัน (Me)
 *    - ผู้มีสิทธิ์เข้าถึง: ทุกคน (Anyone)
 * 4) คัดลอก URL ของเว็บแอป ไปใส่ในไฟล์ library-site.html ที่บรรทัด
 *      const STATS_ENDPOINT="";   →   const STATS_ENDPOINT="URL ที่คัดลอก";
 * 5) นำไฟล์ไปไว้บนเว็บไซต์ของวิทยาลัย (ต้องเป็นเว็บของวิทยาลัยเอง ไม่ใช่หน้าแสดงตัวอย่างบน claude.ai
 *    เพราะหน้านั้นบล็อกการส่งข้อมูลออกนอกหน้า)
 *
 * ข้อมูลที่บันทึก: เวลา · ชั้นปี (1–4) · รหัสแฝง 10 ตัวอักษร (ไม่มีรหัสนักศึกษาจริงและไม่มีชื่อ)
 * ดูสถิติ: ในชีต "usage" เลือกข้อมูลทั้งหมด > แทรก > ตาราง Pivot
 *          แถว = ชั้นปี, ค่า = COUNTA ของเวลา (จำนวนครั้ง) และนับรหัสแฝงไม่ซ้ำ (จำนวนคน)
 */
const SHEET_NAME = 'usage';

function doPost(e) {
  try {
    const rec = JSON.parse(e.postData.contents);
    const year = Number(rec.y);
    if (!(year >= 1 && year <= 4)) return ContentService.createTextOutput('bad');
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) sh.appendRow(['เวลา', 'ชั้นปี', 'รหัสแฝง']);
    sh.appendRow([new Date(), year, String(rec.p || '').slice(0, 10)]);
    return ContentService.createTextOutput('ok');
  } catch (err) {
    return ContentService.createTextOutput('error');
  }
}
