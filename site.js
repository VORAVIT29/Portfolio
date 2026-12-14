const PRE = {
  th: ["กำลังขึ้น", "โคจร", "พร้อม"],
  en: ["Rising", "Orbiting", "Ready"],
};
const KEY = "portfolio-lang";
const ORBITS = 5;

const app = document.querySelector("#app");
if (!app) throw new Error("#app not found");

let lang = getLang();
let entered = false;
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
  const pre = app.querySelector("#preloader");
  if (entered && pre) {
    pre.classList.add("is-done");
    document.body.classList.remove("is-loading");
    return;
  }
  runPreloader(PRE[lang], reduceMotion, () => {
    entered = true;
  });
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

function runPreloader(status, reduceMotion, onEnter) {
  const pre = app.querySelector("#preloader");
  const count = app.querySelector("#preCount");
  const word = app.querySelector("#preStatus");
  const enter = app.querySelector("#enterBtn");
  if (!pre || !count || !word || !enter) return;

  document.body.classList.add("is-loading");
  if (reduceMotion) {
    count.textContent = "100";
    word.textContent = status[2];
    pre.classList.add("is-ready");
  } else {
    const start = performance.now();
    const tick = (now) => {
      const n = Math.min(100, Math.floor(((now - start) / 1600) * 100));
      count.textContent = String(n).padStart(3, "0");
      word.textContent = n < 34 ? status[0] : n < 90 ? status[1] : status[2];
      pre.style.setProperty("--load", String(n));
      if (n < 100) requestAnimationFrame(tick);
      else pre.classList.add("is-ready");
    };
    requestAnimationFrame(tick);
  }

  enter.addEventListener(
    "click",
    () => {
      pre.classList.add("is-done");
      document.body.classList.remove("is-loading");
      onEnter();
    },
    { once: true },
  );
}
