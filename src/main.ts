import "./style.css";
import type { Lang } from "./data/profile";
import { getLang, setLang, toggleLang } from "./i18n";
import { labels } from "./i18n";
import { renderApp } from "./render";
import { mountSolar, runPreloader } from "./solar";

const app = document.querySelector<HTMLDivElement>("#app");
if (!app) throw new Error("#app not found");

let lang: Lang = getLang();
let entered = false;
let stopSolar = (): void => {};
let stopChrome = (): void => {};
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

function mount(): void {
  stopSolar();
  document.documentElement.lang = lang === "th" ? "th" : "en";
  app!.innerHTML = renderApp(lang);
  stopSolar = mountSolar(app!, reduceMotion);
  bindChrome();
  const pre = app!.querySelector<HTMLElement>("#preloader");
  if (entered && pre) {
    pre.classList.add("is-done");
    document.body.classList.remove("is-loading");
    return;
  }
  runPreloader(app!, labels[lang].preStatus, reduceMotion, () => {
    entered = true;
  });
}

function bindChrome(): void {
  stopChrome();
  const toTop = app!.querySelector<HTMLButtonElement>("#toTop");
  const onScroll = (): void => {
    toTop?.classList.toggle("is-on", window.scrollY > 48);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  toTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });
  stopChrome = () => window.removeEventListener("scroll", onScroll);
}

app.addEventListener("click", (e) => {
  const target = e.target as HTMLElement;
  const toggle = target.closest("[data-lang-toggle]");
  if (!toggle) return;
  lang = toggleLang(lang);
  mount();
});

document.documentElement.style.scrollBehavior = reduceMotion ? "auto" : "smooth";
document.documentElement.style.setProperty(
  "--cursor",
  `url("${import.meta.env.BASE_URL}icons/cursor.png?v=3") 2 2, auto`,
);

mount();
setLang(lang);
