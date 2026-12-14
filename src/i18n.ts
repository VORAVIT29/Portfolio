import type { Lang } from "./data/profile";

const STORAGE_KEY = "portfolio-lang";

export const labels: Record<
  Lang,
  {
    nav: { home: string; experience: string; skills: string; about: string; contact: string; study: string };
    downloadCv: string;
    heroCtaExperience: string;
    roleCount: string;
    sections: {
      about: string;
      experience: string;
      education: string;
      skills: string;
      contact: string;
      study: string;
    };
    studyNote: string;
    techStack: string;
    languages: string;
    phone: string;
    email: string;
    github: string;
    techDoc: string;
    companySite: string;
    enter: string;
    backToTop: string;
    scrollHint: string;
    preStatus: [string, string, string];
  }
> = {
  en: {
    nav: {
      home: "Home",
      experience: "Experience",
      skills: "Skills",
      about: "About",
      contact: "Contact",
      study: "Study",
    },
    downloadCv: "Download CV",
    heroCtaExperience: "View experience",
    roleCount: "positions",
    sections: {
      about: "About",
      experience: "Work experience",
      education: "Education",
      skills: "Skills",
      contact: "Contact",
      study: "Study",
    },
    studyNote: "Planning to study this next.",
    techStack: "Tech stack",
    languages: "Languages",
    phone: "Phone",
    email: "Email",
    github: "GitHub",
    techDoc: "Documentation",
    companySite: "Company website",
    enter: "Enter",
    backToTop: "Back to top",
    scrollHint: "Scroll slowly.",
    preStatus: ["Rising", "Orbiting", "Ready"],
  },
  th: {
    nav: {
      home: "หน้าแรก",
      experience: "ประสบการณ์",
      skills: "ทักษะ",
      about: "เกี่ยวกับ",
      contact: "ติดต่อ",
      study: "เรียนเพิ่ม",
    },
    downloadCv: "ดาวน์โหลด CV",
    heroCtaExperience: "ดูประสบการณ์",
    roleCount: "ตำแหน่ง",
    sections: {
      about: "เกี่ยวกับ",
      experience: "ประสบการณ์ทำงาน",
      education: "การศึกษา",
      skills: "ทักษะ",
      contact: "ติดต่อ",
      study: "เรียนเพิ่ม",
    },
    studyNote: "กำลังจะเรียนเพิ่มเติม",
    techStack: "เทคโนโลยี",
    languages: "ภาษา",
    phone: "โทรศัพท์",
    email: "อีเมล",
    github: "GitHub",
    techDoc: "เอกสารอ้างอิง",
    companySite: "เว็บไซต์บริษัท",
    enter: "เข้าชม",
    backToTop: "กลับขึ้นบน",
    scrollHint: "เลื่อนช้าๆ",
    preStatus: ["กำลังขึ้น", "โคจร", "พร้อม"],
  },
};

export function getLang(): Lang {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === "en" || stored === "th") return stored;
  return "th";
}

export function setLang(lang: Lang): void {
  localStorage.setItem(STORAGE_KEY, lang);
}

export function toggleLang(current: Lang): Lang {
  const next: Lang = current === "en" ? "th" : "en";
  setLang(next);
  return next;
}