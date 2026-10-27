// Pulsanti "interactive hover": a ogni .btn aggiunge la scritta che esce, la scritta con freccia che entra
// e il riempimento che sale (CSS in global.css). Le copie sono aria-hidden: lo screen reader legge il testo una volta.
const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
const arrowUp = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>';

document.querySelectorAll<HTMLElement>(".btn").forEach((btn) => {
  if (btn.querySelector(".btn-label")) return;
  const text = (btn.textContent ?? "").trim();
  const external = /↗\s*$/.test(text);
  const clean = text.replace(/\s*[↗→]\s*$/, "");
  const label = document.createElement("span");
  label.className = "btn-label";
  label.textContent = text;
  const hover = document.createElement("span");
  hover.className = "btn-hover";
  hover.setAttribute("aria-hidden", "true");
  hover.append(Object.assign(document.createElement("span"), { textContent: clean }));
  hover.insertAdjacentHTML("beforeend", external ? arrowUp : arrow);
  const fill = document.createElement("span");
  fill.className = "btn-fill";
  fill.setAttribute("aria-hidden", "true");
  btn.replaceChildren(label, hover, fill);
});
