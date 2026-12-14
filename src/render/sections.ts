import type { RenderCtx } from "./context";
import { techChips } from "../tech-links";
import { linkClass, sectionScroll, techLinkClass } from "./ui";

export function renderAboutSection(ctx: RenderCtx): string {
  const { p, l } = ctx;
  return `
      <section id="about" class="${sectionScroll} rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 class="text-xl font-bold text-gray-900 sm:text-2xl">${l.sections.about}</h2>
        <p class="mt-4 leading-relaxed text-gray-600">${p.about}</p>
      </section>`;
}

export function renderExperienceSection(ctx: RenderCtx): string {
  const { p, l } = ctx;
  const jobsHtml = p.jobs
    .map((job) => {
      const companyLink = `<a href="${job.companyUrl}" target="_blank" rel="noopener noreferrer" class="${linkClass}" title="${l.companySite}">${job.company}</a>`;
      return `
    <article class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
      <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 class="text-lg font-semibold text-gray-900">${companyLink}</h3>
        <p class="text-sm font-medium text-orange-600">${job.period}</p>
      </div>
      <p class="mt-1 text-sm text-gray-600">${job.role}</p>
      <div class="mt-4">
        <p class="mb-2 text-xs font-medium text-gray-700">${l.techStack}</p>
        ${techChips(job.stack, techLinkClass, l.techDoc)}
      </div>
      <ul class="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-gray-600">
        ${job.highlights.map((h) => `<li>${h}</li>`).join("")}
      </ul>
    </article>`;
    })
    .join("");

  return `
      <section id="experience" class="${sectionScroll} space-y-6">
        <div class="flex flex-wrap items-end justify-between gap-2 border-b border-gray-200 pb-3">
          <h2 class="text-xl font-bold text-gray-900 sm:text-2xl">${l.sections.experience}</h2>
          <span class="text-sm text-gray-500">${p.jobs.length} ${l.roleCount}</span>
        </div>
        <div class="space-y-4">${jobsHtml}</div>
      </section>`;
}

export function renderEducationSection(ctx: RenderCtx): string {
  const { p, l } = ctx;
  const eduHtml = p.education
    .map(
      (e) => `
    <li class="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <p class="font-semibold text-gray-900">${e.school}</p>
      <p class="mt-1 text-sm font-medium text-orange-600">${e.degree}</p>
      <p class="mt-2 text-sm text-gray-500">${e.period}</p>
    </li>`,
    )
    .join("");

  return `
      <section id="education" class="${sectionScroll} space-y-6">
        <h2 class="border-b border-gray-200 pb-3 text-xl font-bold text-gray-900 sm:text-2xl">${l.sections.education}</h2>
        <ul class="grid gap-4 sm:grid-cols-2">${eduHtml}</ul>
      </section>`;
}

export function renderStudySection(ctx: RenderCtx): string {
  const { p, l } = ctx;
  return `
      <section id="study" class="${sectionScroll} space-y-6">
        <h2 class="border-b border-gray-200 pb-3 text-xl font-bold text-gray-900 sm:text-2xl">${l.sections.study}</h2>
        <article class="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <h3 class="text-sm font-semibold text-gray-900"><a href="https://microservices.io/" target="_blank" rel="noopener noreferrer" class="${linkClass}">${p.studying}</a></h3>
          <p class="mt-2 text-sm text-gray-600">${l.studyNote}</p>
        </article>
      </section>`;
}

export function renderSkillsSection(ctx: RenderCtx): string {
  const { p, l } = ctx;
  const row = (label: string, body: string) => `
    <div class="grid gap-2 border-b border-gray-100 py-3 sm:grid-cols-[9rem_1fr] sm:items-center sm:gap-6">
      <h3 class="text-sm font-semibold text-gray-900">${label}</h3>
      <div class="min-w-0">${body}</div>
    </div>`;
  const skillsHtml = p.skillGroups
    .map((g) => row(g.label, techChips(g.items, techLinkClass, l.techDoc)))
    .join("");

  return `
      <section id="skills" class="${sectionScroll} space-y-6">
        <h2 class="border-b border-gray-200 pb-3 text-xl font-bold text-gray-900 sm:text-2xl">${l.sections.skills}</h2>
        <div class="rounded-xl border border-gray-200 bg-white px-4 shadow-sm sm:px-6">
          ${skillsHtml}
          ${row(l.languages, `<p class="text-sm text-gray-600">${p.languages}</p>`)}
        </div>
      </section>`;
}