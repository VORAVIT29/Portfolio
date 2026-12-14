type TechMeta = {
  url: string;
  /** simple-icons slug — https://cdn.simpleicons.org/{icon}/{color} */
  icon?: string;
  color?: string;
  /** when no brand icon exists */
  abbr?: string;
  /** local file in public/ */
  img?: string;
};

/** Docs + icon metadata — keys match text in profile strings. */
const TECH_META: Record<string, TechMeta> = {
  Angular: { url: "https://angular.dev/overview", icon: "angular", color: "DD0031" },
  TypeScript: { url: "https://www.typescriptlang.org/docs/", icon: "typescript", color: "3178C6" },
  HTML: { url: "https://developer.mozilla.org/en-US/docs/Web/HTML", icon: "html5", color: "E34F26" },
  CSS: { url: "https://developer.mozilla.org/en-US/docs/Web/CSS", icon: "css3", color: "1572B6" },
  "RESTful API": {
    url: "https://developer.mozilla.org/en-US/docs/Glossary/REST",
    icon: "openapiinitiative",
    color: "6BA539",
  },
  "Java (Spring Boot)": {
    url: "https://spring.io/projects/spring-boot",
    icon: "springboot",
    color: "6DB33F",
  },
  "Java Spring Boot": {
    url: "https://spring.io/projects/spring-boot",
    icon: "springboot",
    color: "6DB33F",
  },
  "JasperSoft Report": {
    url: "https://community.jaspersoft.com/documentation",
    img: "icons/jaspersoft.png",
  },
  "JPA/Hibernate": {
    url: "https://hibernate.org/orm/documentation/",
    icon: "hibernate",
    color: "59666C",
  },
  MySQL: { url: "https://dev.mysql.com/doc/", icon: "mysql", color: "4479A1" },
  Git: { url: "https://git-scm.com/doc", icon: "git", color: "F05032" },
  Apex: {
    url: "https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/",
    img: "icons/apex.png",
  },
  "Lightning Web Components (LWC)": {
    url: "https://developer.salesforce.com/docs/platform/lwc/guide",
    img: "icons/lwc.png",
  },
  SOQL: {
    url: "https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/",
    img: "icons/soql.png",
  },
  "Salesforce no-code tools": {
    url: "https://www.salesforce.com/products/platform/overview/",
    icon: "salesforce",
    color: "00A1E0",
  },
  "Salesforce no-code": {
    url: "https://www.salesforce.com/products/platform/overview/",
    icon: "salesforce",
    color: "00A1E0",
  },
};

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function parseTechParts(commaSeparated: string): string[] {
  return commaSeparated.split(",").map((p) => p.trim()).filter(Boolean);
}

function iconImgSized(name: string, size: number): string {
  const meta = TECH_META[name];
  const title = escapeHtml(name);
  if (meta?.img) {
    return `<img src="${import.meta.env.BASE_URL}${meta.img}" alt="" width="${size}" height="${size}" class="shrink-0 rounded-sm bg-white/90 object-contain" loading="lazy" decoding="async" title="${title}" />`;
  }
  if (meta?.icon) {
    const color = meta.color ?? "666666";
    return `<img src="https://cdn.simpleicons.org/${meta.icon}/${color}" alt="" width="${size}" height="${size}" class="shrink-0 rounded-sm" loading="lazy" decoding="async" title="${title}" />`;
  }
  const abbr = escapeHtml(meta?.abbr ?? name.slice(0, 2).toUpperCase());
  return `<span class="inline-flex shrink-0 items-center justify-center rounded-sm bg-gray-200 font-bold text-gray-600" style="width:${size}px;height:${size}px;font-size:${Math.max(9, size * 0.38)}px" aria-hidden="true" title="${title}">${abbr}</span>`;
}

/** Chips: icon + label, linked to docs when known. */
export function techChips(
  commaSeparated: string,
  linkClass: string,
  docTitle: string,
): string {
  const chip =
    "inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-700 hover:border-orange-200 hover:bg-orange-50";
  const parts = parseTechParts(commaSeparated);
  return `<div class="flex flex-wrap gap-2">${parts
    .map((name) => {
      const meta = TECH_META[name];
      const label = escapeHtml(name);
      const icon = iconImgSized(name, 18);
      if (!meta?.url) {
        return `<span class="${chip}">${icon}<span>${label}</span></span>`;
      }
      const title = escapeHtml(`${docTitle}: ${name}`);
      return `<a href="${meta.url}" target="_blank" rel="noopener noreferrer" class="${chip} ${linkClass}" title="${title}">${icon}<span class="min-w-0">${label}</span></a>`;
    })
    .join("")}</div>`;
}

export function linkTechList(
  commaSeparated: string,
  linkClass: string,
  docTitle: string,
): string {
  return techChips(commaSeparated, linkClass, docTitle);
}