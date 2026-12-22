# SpaceVote E-Voting — Prototype เว็บ

Prototype แบบกดเล่นได้ ใช้ Mood Board **Blue 01** (ฟ้า #01568D · เหลือง #FFCC03 · Anuphan)
เป็นเว็บ static ไม่มีขั้นตอน build

## หน้าจอ
- `#login` — เข้าสู่ระบบ
- `#thaid` — เข้าสู่ระบบด้วย ThaID
- `#eduid` — เข้าสู่ระบบด้วย Education ID
- `#list` — รายการลงคะแนน
- `#detail` — รายละเอียดการเลือกตั้ง
- `#cand` — รายชื่อผู้สมัคร
- `#doc` — เอกสารแนะนำตัวผู้สมัคร
- `#select` — เลือกผู้สมัคร
- `#review` — ตรวจทานบัตรเลือกตั้ง
- `#confirm` — ยืนยันการส่งบัตร
- `#success` — ส่งบัตรเลือกตั้งสำเร็จ
- `#voted` — รายการหลังลงคะแนน
- `#sec` — ข้อมูลความปลอดภัยบัตรเลือกตั้ง

## ทดลองบนเครื่อง
```bash
npx serve .
```

## Deploy ขึ้น Vercel
1. สร้าง repo ว่างบน GitHub แล้ว push
   ```bash
   git remote add origin https://github.com/<บัญชี>/spacevote-web.git
   git push -u origin main
   ```
2. vercel.com → Add New… → Project → Import repo → Framework Preset: **Other**, Build Command: เว้นว่าง → Deploy
   (หรือรัน `npx vercel --prod` ในโฟลเดอร์นี้)

> ข้อมูลผู้สมัคร ผู้ใช้ และคะแนนเป็นข้อมูลตัวอย่าง (mockup)
> หน้าจอ ThaID / Education ID เป็นภาพจำลองเพื่อการออกแบบ แนะนำเปิด Vercel Deployment Protection ก่อนแชร์ลิงก์
