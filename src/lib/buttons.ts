// Interactive hover button su tutti i pulsanti .btn del sito (adattamento di InteractiveHoverButton, senza React).
// Struttura aggiunta: testo originale + copia con freccia che entra da destra + pallino che si espande (stili in global.css).
// La copia è aria-hidden: screen reader e motori leggono solo il testo originale.
const arrow =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';

document.querySelectorAll<HTMLElement>(".btn:not(.ihb)").forEach((btn) => {
  const text = btn.textContent?.trim();
  if (!text) return;
  const label = document.createElement("span");
  label.className = "ihb-label";
  while (btn.firstChild) label.append(btn.firstChild);

  const hover = document.createElement("span");
  hover.className = "ihb-hover";
  hover.setAttribute("aria-hidden", "true");
  const copy = document.createElement("span");
  copy.textContent = text;
  hover.append(copy);
  hover.insertAdjacentHTML("beforeend", arrow);

  const dot = document.createElement("span");
  dot.className = "ihb-dot";
  dot.setAttribute("aria-hidden", "true");

  btn.append(label, hover, dot);
  btn.classList.add("ihb");
});
