// Anteprime social 1200x630 JPEG (WhatsApp, LinkedIn, Facebook) per le immagini usate come copertina di pagina (og: true).
import { readFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sources = JSON.parse(await readFile(join(root, "scripts/media-sources.json"), "utf8")).filter((s) => s.og);
for (const s of sources) {
  const out = join(root, "public/og", `${s.id}.jpg`);
  await mkdir(dirname(out), { recursive: true });
  await sharp(join(root, ".media-cache", s.file)).rotate().flatten({ background: "#ffffff" }).resize(1200, 630, { fit: "cover", position: "attention" }).jpeg({ quality: 82, mozjpeg: true }).toFile(out);
}
console.log("OG:", sources.length);
