# SpaceVote E-Voting Prototype (Mood Board Blue 01)

Static prototype 3 ชุด — ไม่มีขั้นตอน build

| หน้า | ไฟล์ |
|---|---|
| หน้าเลือก prototype | `index.html` |
| เว็บผู้มีสิทธิเลือกตั้ง | `web.html` |
| แอป EduPass | `app.html` |
| ผู้ดูแลระบบ | `admin.html` + `admin.js` |

## ทดลองบนเครื่อง
```bash
npx serve .
```

## Deploy ขึ้น Vercel
1. สร้าง repo ว่างบน GitHub แล้ว push
   ```bash
   git remote add origin https://github.com/<บัญชี>/spacevote-prototype.git
   git push -u origin main
   ```
2. vercel.com → Add New → Project → Import repo
3. Framework Preset: **Other** · Build Command: เว้นว่าง · Output Directory: `.` → Deploy

หรือ `npx vercel --prod` ในโฟลเดอร์นี้

> ข้อมูลในหน้าจอเป็นข้อมูลตัวอย่าง (mockup) และหน้าจอ ThaID / Education ID เป็นภาพจำลองเพื่อการออกแบบ แนะนำเปิด Vercel Deployment Protection ก่อนแชร์ลิงก์
