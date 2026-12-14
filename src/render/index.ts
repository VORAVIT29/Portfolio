import type { Lang } from "../data/profile";
import { createRenderCtx } from "./context";
import { renderFooter } from "./footer";
import { renderHeader } from "./header";
import { renderHero } from "./hero";
import {
  renderAboutSection,
  renderEducationSection,
  renderExperienceSection,
  renderSkillsSection,
  renderStudySection,
} from "./sections";

export function renderApp(lang: Lang): string {
  const ctx = createRenderCtx(lang);
  const { l, p } = ctx;

  return `
  <div class="solar min-h-dvh">
    <canvas id="stars" aria-hidden="true"></canvas>
    <div id="preloader" role="status" aria-live="polite">
      <p class="preloader__title">${p.name}</p>
      <p id="preCount">000</p>
      <p id="preStatus">${l.preStatus[0]}</p>
      <button type="button" id="enterBtn">${l.enter}</button>
    </div>
    ${renderHeader(ctx)}

    <main class="relative z-10 mx-auto max-w-6xl space-y-16 px-4 pb-8 pt-6 sm:px-6 sm:pb-12 sm:pt-8">
      ${renderHero(ctx)}
      ${renderExperienceSection(ctx)}
      ${renderSkillsSection(ctx)}
      ${renderEducationSection(ctx)}
      ${renderAboutSection(ctx)}
      ${renderStudySection(ctx)}
    </main>

    ${renderFooter(ctx)}
    <button type="button" id="toTop" class="to-top" aria-label="${l.backToTop}">↑</button>
  </div>`;
}
