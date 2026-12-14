import { CV_PDF_PATH } from "../data/profile";
import type { RenderCtx } from "./context";
import { heroContactLinks } from "./contact";
import { btnOutline, btnPrimary, sectionScroll } from "./ui";

const PLANETS: { href: string; ball: string; label: (l: RenderCtx["l"]) => string }[] = [
  { href: "#contact", ball: "#d7d2c8", label: (l) => l.nav.contact },
  { href: "#about", ball: "#f3e2b8", label: (l) => l.nav.about },
  { href: "#experience", ball: "#7eb6d6", label: (l) => l.nav.experience },
  { href: "#education", ball: "#e07a5f", label: (l) => l.sections.education },
  { href: "#skills", ball: "#e8a317", label: (l) => l.nav.skills },
];

export function renderHero(ctx: RenderCtx): string {
  const { p, l } = ctx;
  const phase = Math.random();
  const orbits = PLANETS.map(
    (planet, i) => `
        <div class="orbit" style="--i:${i}"></div>
        <a class="planet-slot" style="--i:${i};--r:${50 + i * 25}px;--start:${Math.round(((phase + i / PLANETS.length) % 1) * 100)}%" data-orbit href="${planet.href}">
          <span class="planet" style="--ball:${planet.ball}"></span>
          <span class="planet-name">${planet.label(l)}</span>
        </a>`,
  ).join("");

  return `
      <section id="hero" class="${sectionScroll} relative grid items-center gap-8 overflow-hidden py-8 sm:grid-cols-2 sm:py-14">
        <div class="relative z-10 max-w-xl space-y-4">
          <p class="text-xs font-medium uppercase tracking-[0.2em] text-amber-200/80">${p.title}</p>
          <h1 class="text-4xl font-semibold tracking-tight text-amber-50 sm:text-6xl">${p.name}</h1>
          <p class="text-amber-100/70">${p.location}</p>
          ${heroContactLinks(ctx)}
          <div class="flex flex-wrap gap-3 pt-2">
            <a href="#experience" class="${btnPrimary}">${l.heroCtaExperience}</a>
            <a href="${CV_PDF_PATH}" download class="${btnOutline}">${l.downloadCv}</a>
          </div>
          <p class="text-xs uppercase tracking-widest text-amber-100/50">${l.scrollHint}</p>
        </div>
        <div class="orrey" aria-label="${l.nav.home}">
          <div class="orrey-plane">
            <div class="sun" title="${p.name}"></div>
            ${orbits}
          </div>
        </div>
      </section>`;
}