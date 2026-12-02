/**
 * ส่งแจ้งเตือนเข้า LINE ของนักศึกษาทุกคนอัตโนมัติ (Google Apps Script + LINE Messaging API)
 * ใช้คู่กับปุ่ม "ส่งเข้า LINE ทุกคนเลย" ในแท็บ "อัปเดตข้อมูล" ของ library-site.html
 *
 * วิธีติดตั้ง
 * 1) ใน LINE Official Account Manager ของห้องสมุด: ตั้งค่า > Messaging API > เปิดใช้งาน
 *    แล้วไปที่ LINE Developers Console > channel ของห้องสมุด > แท็บ Messaging API
 *    > กด Issue "Channel access token (long-lived)" แล้วคัดลอกไว้ (ห้ามเผยแพร่)
 * 2) เปิด https://script.google.com > โปรเจกต์ใหม่ > วางโค้ดนี้
 * 3) ตั้งค่าโปรเจกต์ (รูปเฟือง) > Script Properties > เพิ่ม 2 รายการ
 *      LINE_TOKEN = Channel access token จากข้อ 1
 *      ADMIN_KEY  = รหัสผู้ดูแลที่ตั้งเอง ยาวอย่างน้อย 12 ตัวอักษร (บรรณารักษ์ใช้กรอกตอนกดส่ง)
 * 4) Deploy > New deployment > Web app : Execute as = Me, Who has access = Anyone
 *    คัดลอก URL ที่ลงท้ายด้วย /exec ไปใส่ช่อง "ลิงก์ส่งอัตโนมัติ" ในแท็บอัปเดตข้อมูล แล้วกดบันทึก
 *
 * หมายเหตุ: ข้อความแบบบรอดแคสต์นับโควตาตามจำนวนผู้รับ ตรวจแพ็กเกจ LINE OA ก่อนใช้งาน
 * รหัส LINE_TOKEN อยู่ในสคริปต์นี้เท่านั้น ไม่อยู่ในหน้าเว็บ
 */
function doPost(e) {
  const props = PropertiesService.getScriptProperties();
  let body;
  try { body = JSON.parse(e.postData.contents); } catch (err) { return out_('bad request'); }
  const adminKey = props.getProperty('ADMIN_KEY');
  if (!adminKey || adminKey.length < 12) return out_('ยังไม่ได้ตั้ง ADMIN_KEY (ต้องยาวอย่างน้อย 12 ตัวอักษร)');
  if (String(body.key || '') !== adminKey) { Utilities.sleep(1500); return out_('รหัสผู้ดูแลไม่ถูกต้อง'); }
  const text = String(body.text || '').slice(0, 5000);
  if (!text.trim()) return out_('ไม่มีข้อความ');
  const res = UrlFetchApp.fetch('https://api.line.me/v2/bot/message/broadcast', {
    method: 'post',
    contentType: 'application/json',
    headers: { Authorization: 'Bearer ' + props.getProperty('LINE_TOKEN') },
    payload: JSON.stringify({ messages: [{ type: 'text', text: text }] }),
    muteHttpExceptions: true
  });
  const code = res.getResponseCode();
  return out_(code === 200 ? 'ok' : 'LINE ตอบกลับ ' + code + ': ' + res.getContentText().slice(0, 200));
}

function out_(t) { return ContentService.createTextOutput(t); }
