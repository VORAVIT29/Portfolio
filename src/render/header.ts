import { CV_PDF_PATH } from "../data/profile";
import type { RenderCtx } from "./context";
import { contactQuickBar } from "./contact";
import { btnPrimary } from "./ui";

export function renderHeader(ctx: RenderCtx): string {
  const { lang, otherLang, p, l } = ctx;
  return `
    <header class="sticky top-0 z-20 border-b border-amber-100/10 bg-[#0c0a09] shadow-sm">
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <div class="header-row flex flex-wrap items-center justify-between gap-3 py-3">
          <a href="#hero" class="text-base font-semibold text-amber-300 sm:text-lg">${p.name}</a>
          <div class="flex items-center gap-2">
            <button type="button" data-lang-toggle class="rounded-md border border-amber-100/30 px-3 py-1.5 text-xs font-medium text-amber-50 hover:bg-amber-50/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-300" aria-label="Switch to ${otherLang === "en" ? "English" : "Thai"}">
              ${lang === "en" ? "TH" : "EN"}
            </button>
            <a href="${CV_PDF_PATH}" download class="${btnPrimary}">${l.downloadCv}</a>
          </div>
        </div>
        <nav class="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-amber-100/10 py-2.5 text-sm text-amber-50/80" aria-label="Primary">
          <a class="hover:text-amber-200" href="#experience">${l.nav.experience}</a>
          <a class="hover:text-amber-200" href="#skills">${l.nav.skills}</a>
          <a class="hover:text-amber-200" href="#education">${l.sections.education}</a>
          <a class="hover:text-amber-200" href="#about">${l.nav.about}</a>
        </nav>
      </div>
    </header>
    ${contactQuickBar(ctx)}`;
}