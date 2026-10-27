// Mini-markdown per i testi nei dati: **grassetto** -> <strong>, [testo](/percorso/) -> link. L'input è testo nostro (non utente).
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const link = (_: string, text: string, href: string) => {
  const ext = /^https?:\/\//.test(href);
  return `<a href="${href}"${ext ? ' rel="noopener" target="_blank"' : ""}>${text}</a>`;
};
export const md = (s: string) =>
  esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(((?:\/|https?:\/\/)[^)\s]*)\)/g, link);
export const plain = (s: string) => s.replace(/\*\*/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
