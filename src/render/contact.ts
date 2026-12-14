import type { RenderCtx } from "./context";
import { linkClass } from "./ui";

export function telHref(phone: string): string {
  return phone.replace(/-/g, "");
}

export function contactQuickBar(ctx: RenderCtx): string {
  const { p, l } = ctx;
  return `
    <div id="contact" class="border-b border-amber-100/10 bg-black/30">
      <div class="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-2 px-4 py-2.5 text-sm sm:px-6">
        <span class="font-semibold text-amber-50">${l.sections.contact}:</span>
        <a href="tel:${telHref(p.phone)}" class="${linkClass}">${p.phone}</a>
        <a href="mailto:${p.email}" class="${linkClass} max-w-full truncate sm:max-w-none sm:whitespace-normal">${p.email}</a>
        <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="${linkClass} hidden truncate sm:inline">${p.github}</a>
      </div>
    </div>`;
}

export function heroContactLinks(ctx: RenderCtx): string {
  const { p } = ctx;
  return `
          <p class="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-sm text-amber-100/80">
            <a href="tel:${telHref(p.phone)}" class="underline-offset-2 hover:text-amber-50 hover:underline">${p.phone}</a>
            <a href="mailto:${p.email}" class="underline-offset-2 hover:text-amber-50 hover:underline">${p.email}</a>
          </p>`;
}