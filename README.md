# Portfolio

หน้าแนะนำตัวของ Voravit Saenmo (Full Stack Developer) เนื้อหาอิงจาก CV ใน [`public/Voravit_Saenmo_Cv.pdf`](public/Voravit_Saenmo_Cv.pdf) สลับภาษาไทย/อังกฤษได้บนหน้าเว็บ

## เครื่องมือที่ใช้

| เทคโนโลยี | บทบาท |
|-----------|--------|
| **HTML5** | โครงหน้าเว็บ, semantic markup, meta / accessibility พื้นฐาน |
| **TypeScript** | พิมพ์ข้อมูลและลอจิกฝั่ง client ให้ชัดเจน ลดข้อผิดพลาดตอน build |
| **Tailwind CSS** | utility-first สไตล์ UI โดยไม่เขียน CSS แยกยาว |
| **Vite** | dev server, HMR, bundle สำหรับ production |

ไม่ใช้ UI framework (React / Vue ฯลฯ) — เป็นหน้า static ที่เรนเดอร์จาก TypeScript ตรงไปที่ DOM

## พัฒนาในเครื่อง

```bash
npm install
npm run dev
```

| คำสั่ง | ความหมาย |
|--------|----------|
| `npm run dev` | รัน dev server (ค่าเริ่มต้น http://localhost:5173) |
| `npm run build` | ตรวจ TypeScript แล้ว build ไปที่ `dist/` |
| `npm run preview` | เปิด preview ของ build production |