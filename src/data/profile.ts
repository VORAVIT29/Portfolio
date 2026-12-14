export const CV_PDF_PATH = `${import.meta.env.BASE_URL}Voravit_Saenmo_Cv.pdf`;

export type Lang = "en" | "th";

export type Job = {
  company: string;
  companyUrl: string;
  period: string;
  role: string;
  stack: string;
  highlights: string[];
};

export type EducationEntry = {
  school: string;
  period: string;
  degree: string;
};

export type SkillGroup = {
  label: string;
  items: string;
};

export type LocalizedProfile = {
  name: string;
  title: string;
  location: string;
  phone: string;
  email: string;
  github: string;
  githubUrl: string;
  about: string;
  jobs: Job[];
  education: EducationEntry[];
  skillGroups: SkillGroup[];
  studying: string;
  languages: string;
};

export const profile: Record<Lang, LocalizedProfile> = {
  en: {
    name: "Voravit Saenmo",
    title: "Full Stack Developer",
    location: "Nonthaburi, Bangkok",
    phone: "095-542-9345",
    email: "voravit.saenmo@gmail.com",
    github: "github.com/VORAVIT29",
    githubUrl: "https://github.com/VORAVIT29",
    about:
      "Full Stack Developer with 3 years of experience building web applications. I build frontend with Angular and LWC, and backend with Java Spring Boot and Apex (Salesforce), including triggers and scheduled jobs. I develop RESTful APIs, integrate ThaID login (OAuth 2.0), optimize slow SQL queries, and build reports with JasperSoft. Experience in healthcare and Salesforce systems, client meetings, and Agile teams. I write clean, secure code.",
    jobs: [
      {
        company: "NEO NETWORK CO., LTD.",
        companyUrl: "https://neonetwork-th.com/",
        period: "Aug 2023 – Nov 2026",
        role: "Programmer (Full Stack Developer)",
        stack: "Angular, Java Spring Boot, MySQL, JasperSoft Report",
        highlights: [
          "OPD system — rebuilt from scratch: 7 modules (Triage, Appointments, Consult, Doctor room, Nurse room, Lab, X-ray).",
          "IPD system — maintenance and new features from user requests.",
          "Improved slow SQL queries; fixed and prevented N+1 from JPA lazy loading.",
          "Built reports with JasperSoft Report.",
          "Added ThaID login (OAuth 2.0) on Spring Boot and Angular.",
          "Production database: MySQL.",
        ],
      },
      {
        company: "BERYL 8 PLUS CO., LTD.",
        companyUrl: "https://www.beryl8.com/en/home",
        period: "Dec 2022 – May 2023",
        role: "Programmer Developer (Intern)",
        stack: "Apex, Lightning Web Components (LWC), SOQL, Salesforce no-code tools",
        highlights: [
          "Joined client meetings to gather requirements.",
          "Designed data-entry forms on Salesforce (no-code and LWC).",
          "Apex triggers and scheduled jobs for automation.",
          "Built a data-entry component; fixed a filter bug in a report.",
          "Followed secure coding practices and Apex testing standards.",
          "Worked in an Agile team.",
        ],
      },
    ],
    education: [
      {
        school: "King Mongkut's University of Technology North Bangkok",
        period: "2019 – 2023",
        degree: "Bachelor of Science in Information Technology",
      },
      {
        school: "Seekan (Wattananunuppathum) school",
        period: "2013 – 2019",
        degree: "Sciences and Mathematics Program",
      },
    ],
    skillGroups: [
      { label: "Frontend", items: "Angular, TypeScript, HTML, CSS" },
      {
        label: "Backend",
        items: "RESTful API, Java (Spring Boot), JasperSoft Report, JPA/Hibernate",
      },
      { label: "Database", items: "MySQL" },
      { label: "Tools", items: "Git" },
      { label: "Salesforce", items: "Apex, Lightning Web Components (LWC)" },
    ],
    studying: "Microservices",
    languages: "Thai — Native · English — Intermediate",
  },
  th: {
    name: "วรวิช แสนโม่",
    title: "Full Stack Developer",
    location: "นนทบุรี, กรุงเทพฯ",
    phone: "095-542-9345",
    email: "voravit.saenmo@gmail.com",
    github: "github.com/VORAVIT29",
    githubUrl: "https://github.com/VORAVIT29",
    about:
      "นักพัฒนา Full Stack ประสบการณ์ 3 ปี พัฒนาเว็บแอปพลิเคชัน ฝั่งหน้าเว็บใช้ Angular และ LWC ฝั่งหลังบ้านใช้ Java Spring Boot และ Apex (Salesforce) รวม triggers และ scheduled jobs พัฒนา RESTful API เชื่อม ThaID (OAuth 2.0) ปรับปรุง SQL ที่ช้า และสร้างรายงานด้วย JasperSoft มีประสบการณ์ระบบสุขภาพและ Salesforce เข้าร่วมประชุมลูกค้า และทำงานแบบ Agile เขียนโค้ดที่สะอาดและปลอดภัย",
    jobs: [
      {
        company: "บริษัท นีโอ เน็ตเวิร์ค จำกัด",
        companyUrl: "https://neonetwork-th.com/",
        period: "ส.ค. 2566 – พ.ย. 2569",
        role: "โปรแกรมเมอร์ (Full Stack Developer)",
        stack: "Angular, Java Spring Boot, MySQL, JasperSoft Report",
        highlights: [
          "ระบบ OPD — สร้างใหม่ทั้งระบบ 7 โมดูล (คัดกรอง นัดหมาย ปรึกษา ห้องแพทย์ ห้องพยาบาล แล็บ X-ray).",
          "ระบบ IPD — ดูแลรักษาและพัฒนาฟีเจอร์ตามคำขอผู้ใช้.",
          "ปรับปรุง SQL ที่ช้า แก้และป้องกันปัญหา N+1 จาก JPA lazy loading.",
          "สร้างรายงานด้วย JasperSoft Report.",
          "เพิ่มล็อกอิน ThaID (OAuth 2.0) ทั้ง Spring Boot และ Angular.",
          "ฐานข้อมูล production: MySQL.",
        ],
      },
      {
        company: "บริษัท เบริล 8 พลัส จำกัด",
        companyUrl: "https://www.beryl8.com/en/home",
        period: "ธ.ค. 2565 – พ.ค. 2566",
        role: "นักพัฒนาโปรแกรม (ฝึกงาน)",
        stack: "Apex, Lightning Web Components (LWC), SOQL, Salesforce no-code",
        highlights: [
          "เข้าร่วมประชุมลูกค้าเพื่อเก็บความต้องการ.",
          "ออกแบบฟอร์มกรอกข้อมูลบน Salesforce (no-code และ LWC).",
          "Apex triggers และ scheduled jobs สำหรับงานอัตโนมัติ.",
          "สร้าง component กรอกข้อมูล แก้บั๊ก filter ในรายงาน.",
          "ปฏิบัติตาม secure coding และมาตรฐาน Apex testing.",
          "ทำงานในทีมแบบ Agile.",
        ],
      },
    ],
    education: [
      {
        school: "มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ",
        period: "2562 – 2566",
        degree: "วท.บ. เทคโนโลยีสารสนเทศ",
      },
      {
        school: "โรงเรียนศึกษานารี (วัฒนานุปถัมภ์)",
        period: "2556 – 2562",
        degree: "ห้องเรียนวิทย์-คณิต",
      },
    ],
    skillGroups: [
      { label: "Frontend", items: "Angular, TypeScript, HTML, CSS" },
      {
        label: "Backend",
        items: "RESTful API, Java (Spring Boot), JasperSoft Report, JPA/Hibernate",
      },
      { label: "ฐานข้อมูล", items: "MySQL" },
      { label: "เครื่องมือ", items: "Git" },
      { label: "Salesforce", items: "Apex, Lightning Web Components (LWC)" },
    ],
    studying: "Microservices",
    languages: "ไทย — ภาษาแม่ · อังกฤษ — ปานกลาง",
  },
};