import { CV_PDF_PATH } from "../data/profile";
import type { RenderCtx } from "./context";

export function renderFooter(ctx: RenderCtx): string {
  const { p, l } = ctx;
  return `
    <footer class="mt-8 border-t border-gray-200 bg-white">
      <div class="mx-auto grid max-w-6xl gap-8 px-4 py-10 text-sm sm:grid-cols-3 sm:px-6">
        <div>
          <p class="font-bold text-orange-500">${p.name}</p>
          <p class="mt-2 text-gray-600">${p.title}</p>
        </div>
        <div class="space-y-2 text-gray-600">
          <p class="font-semibold text-gray-900">${l.nav.experience}</p>
          <a class="block hover:text-orange-600" href="#experience">${l.sections.experience}</a>
          <a class="block hover:text-orange-600" href="#skills">${l.sections.skills}</a>
        </div>
        <div class="space-y-2 text-gray-600">
          <p class="font-semibold text-gray-900">${l.nav.contact}</p>
          <a class="block hover:text-orange-600" href="#contact">${l.sections.contact}</a>
          <a class="block hover:text-orange-600" href="${CV_PDF_PATH}" download>${l.downloadCv}</a>
        </div>
      </div>
      <p class="border-t border-gray-100 py-4 text-center text-xs text-gray-500">© ${new Date().getFullYear()} ${p.name}</p>
    </footer>`;
}