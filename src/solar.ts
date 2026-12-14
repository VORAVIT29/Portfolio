/** Lightweight stand-in for a scroll film: stars + a 0–100 preloader. No media files. */

const ORBITS = 5;

export function mountSolar(root: ParentNode, reduceMotion: boolean): () => void {
  const orbits = root.querySelectorAll("[data-orbit]");
  if (orbits.length !== ORBITS) throw new Error(`expected ${ORBITS} orbits`);

  const canvas = root.querySelector<HTMLCanvasElement>("#stars");
  let raf = 0;
  const stars: { x: number; y: number; z: number }[] = [];
  const ctx = canvas?.getContext("2d");

  function resize(): void {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function frame(): void {
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      if (!reduceMotion) s.y += s.z * 0.15;
      if (s.y > canvas.height) s.y = 0;
      ctx.fillStyle = `rgba(251,248,238,${0.25 + s.z})`;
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

  const onScroll = (): void => {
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

export function runPreloader(root: ParentNode, status: [string, string, string], reduceMotion: boolean, onEnter: () => void): void {
  const pre = root.querySelector<HTMLElement>("#preloader");
  const count = root.querySelector<HTMLElement>("#preCount");
  const word = root.querySelector<HTMLElement>("#preStatus");
  const enter = root.querySelector<HTMLButtonElement>("#enterBtn");
  if (!pre || !count || !word || !enter) return;

  document.body.classList.add("is-loading");
  if (reduceMotion) {
    count.textContent = "100";
    word.textContent = status[2];
    pre.classList.add("is-ready");
  } else {
    const start = performance.now();
    const tick = (now: number): void => {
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
