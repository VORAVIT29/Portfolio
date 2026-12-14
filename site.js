const KEY = "portfolio-lang";
const ORBITS = 5;

const app = document.querySelector("#app");
if (!app) throw new Error("#app not found");

let lang = getLang();
let stopSolar = () => {};
let stopChrome = () => {};
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

document.documentElement.style.scrollBehavior = reduceMotion ? "auto" : "smooth";
document.documentElement.style.setProperty(
  "--cursor",
  'url("icons/cursor.png?v=3") 2 2, auto',
);

app.addEventListener("click", (e) => {
  const toggle = e.target.closest("[data-lang-toggle]");
  if (!toggle) return;
  lang = lang === "en" ? "th" : "en";
  localStorage.setItem(KEY, lang);
  mount();
});

mount();

function getLang() {
  const stored = localStorage.getItem(KEY);
  return stored === "en" || stored === "th" ? stored : "th";
}

function mount() {
  stopSolar();
  document.documentElement.lang = lang;
  const tpl = document.getElementById("tpl-" + lang);
  if (!tpl) throw new Error("missing language template");
  app.innerHTML = tpl.innerHTML;
  stopSolar = mountSolar(reduceMotion);
  bindChrome();
}

function bindChrome() {
  stopChrome();
  const toTop = app.querySelector("#toTop");
  const onScroll = () => {
    toTop?.classList.toggle("is-on", window.scrollY > 48);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  toTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });
  stopChrome = () => window.removeEventListener("scroll", onScroll);
}

function mountSolar(reduceMotion) {
  const orbits = app.querySelectorAll("[data-orbit]");
  if (orbits.length !== ORBITS) throw new Error("expected " + ORBITS + " orbits");

  const canvas = app.querySelector("#stars");
  let raf = 0;
  const stars = [];
  const ctx = canvas?.getContext("2d");

  function resize() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function frame() {
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      if (!reduceMotion) s.y += s.z * 0.15;
      if (s.y > canvas.height) s.y = 0;
      ctx.fillStyle = "rgba(251,248,238," + (0.25 + s.z) + ")";
      ctx.fillRect(s.x, s.y, s.z > 0.6 ? 2 : 1, s.z > 0.6 ? 2 : 1);
    }
    raf = requestAnimationFrame(frame);
  }

  if (canvas && ctx) {
    resize();
    for (let i = 0; i < 90; i++) {
      stars.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        z: 0.2 + Math.random() * 0.8,
      });
    }
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(frame);
  }

  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? window.scrollY / max : 0;
    document.documentElement.style.setProperty("--scroll", p.toFixed(3));
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", resize);
    window.removeEventListener("scroll", onScroll);
  };
}
