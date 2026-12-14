import type { Lang, LocalizedProfile } from "../data/profile";
import { profile } from "../data/profile";
import { labels } from "../i18n";

export type RenderCtx = {
  lang: Lang;
  otherLang: Lang;
  p: LocalizedProfile;
  l: (typeof labels)[Lang];
};

export function createRenderCtx(lang: Lang): RenderCtx {
  return {
    lang,
    otherLang: lang === "en" ? "th" : "en",
    p: profile[lang],
    l: labels[lang],
  };
}