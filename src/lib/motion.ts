// Movimento allo scroll:
// - .reveal: blocchi che salgono in dissolvenza (con ritardo a cascata tra elementi vicini)
// - i paragrafi, le liste e le immagini nel contenuto ricevono .reveal in automatico
// - titoli h1/h2: le parole compaiono una alla volta
// - leggero parallax sull'immagine hero
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
(window as unknown as { __mcReveal: boolean }).__mcReveal = true;
const main = document.getElementById("main");

if (main && !reduce) {
  // 1. reveal automatico su testo e immagini che non ne hanno già uno
  const auto = main.querySelectorAll<HTMLElement>(":is(.prose-mc > *, p, li, figure, blockquote, dl, form, .img-r, .btn)");
  auto.forEach((el) => {
    if (el.closest(".reveal, .split, [data-no-reveal], dialog, details > div, .hero-img, astro-island") || el.querySelector(".reveal")) return;
    if (el.closest("section")?.querySelector(".hero-img")) return; // la hero entra subito, senza attese
    el.classList.add("reveal");
  });

  // 2. ritardo a cascata tra fratelli (breve: max 3 passi da 50 ms)
  const groups = new Map<Element, HTMLElement[]>();
  main.querySelectorAll<HTMLElement>(".reveal").forEach((el) => {
    const p = el.parentElement!;
    groups.set(p, [...(groups.get(p) ?? []), el]);
  });
  groups.forEach((list) => list.forEach((el, i) => el.style.setProperty("--d", `${Math.min(i, 3) * 50}ms`)));

  // 3. titoli parola per parola
  main.querySelectorAll<HTMLElement>("h1, h2").forEach((h) => {
    if (h.closest("summary, [data-no-reveal], astro-island")) return;
    let i = 0;
    const walk = (node: Node) => {
      [...node.childNodes].forEach((c) => {
        if (c.nodeType === 3) {
          const parts = (c.textContent ?? "").split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((t) => {
            if (!t) return;
            if (/^\s+$/.test(t)) frag.append(t);
            else { const s = document.createElement("span"); s.className = "w"; s.style.setProperty("--i", String(i++)); s.textContent = t; frag.append(s); }
          });
          c.replaceWith(frag);
        } else if (c.nodeType === 1) walk(c);
      });
    };
    walk(h);
    h.classList.add("split");
  });
}

const targets = document.querySelectorAll<HTMLElement>(".reveal, .split");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }),
    { rootMargin: "0px 0px -4% 0px", threshold: 0.05 },
  );
  targets.forEach((el) => io.observe(el));
} else targets.forEach((el) => el.classList.add("is-in"));

const hero = document.querySelector<HTMLElement>(".hero-img");
if (hero && !reduce) {
  let ticking = false;
  const apply = () => { const y = Math.min(window.scrollY, innerHeight); hero.style.transform = `translate3d(0, ${y * 0.18}px, 0) scale(1.06)`; ticking = false; };
  apply();
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(apply); } }, { passive: true });
}
