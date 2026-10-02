// Mini-markdown per i testi nei dati: **grassetto** -> <strong>. L'input è testo nostro (non utente).
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export const md = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
export const plain = (s: string) => s.replace(/\*\*/g, "");
