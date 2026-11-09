// Versioni AVIF delle immagini del sito: i browser moderni le ricevono tramite <picture>, il WebP resta come riserva.
// Qualità adattiva "senza perdere qualità": per ogni file parte da AVIF q74 e misura la fedeltà all'originale
// (SSIM sulla luminanza, blocchi 8x8). Se è inferiore a quella del WebP già pubblicato alza la qualità
// (78, 82, 86, 90) finché non la eguaglia. Rigenera solo i file mancanti o più vecchi del rispettivo WebP.
// Uso: node scripts/avif-media.mjs  (dopo fetch-media; aggiunge "avif": true al manifest)
import { readFile, writeFile, stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const cache = join(root, ".media-cache");
const outDir = join(root, "public/media");
const manifestPath = join(root, "src/data/media.json");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
const sources = Object.fromEntries(JSON.parse(await readFile(join(root, "scripts/media-sources.json"), "utf8")).map((s) => [s.id, s.file]));
const QUALITA = [74, 78, 82, 86, 90];
const TOLLERANZA = 0.0001; // differenze sotto il decimillesimo sono rumore di arrotondamento
const mtime = (p) => stat(p).then((s) => s.mtimeMs, () => 0);

function ssim(a, b, w, h) {
  const C1 = (0.01 * 255) ** 2, C2 = (0.03 * 255) ** 2;
  let s = 0, n = 0;
  for (let y = 0; y + 8 <= h; y += 8)
    for (let x = 0; x + 8 <= w; x += 8) {
      let ma = 0, mb = 0;
      for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { const k = (y + j) * w + x + i; ma += a[k]; mb += b[k]; }
      ma /= 64; mb /= 64;
      let va = 0, vb = 0, cv = 0;
      for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { const k = (y + j) * w + x + i; const da = a[k] - ma, db = b[k] - mb; va += da * da; vb += db * db; cv += da * db; }
      va /= 63; vb /= 63; cv /= 63;
      s += ((2 * ma * mb + C1) * (2 * cv + C2)) / ((ma * ma + mb * mb + C1) * (va + vb + C2));
      n++;
    }
  return n ? s / n : 1;
}
const luma = (input, w, h) => sharp(input).resize(w, h, { fit: "fill" }).greyscale().raw().toBuffer();

const stats = { creati: 0, saltati: 0, errori: 0, webp: 0, avif: 0, qualita: {} };
async function one(id, w) {
  const webpPath = join(outDir, `${id}-${w}.webp`), avifPath = join(outDir, `${id}-${w}.avif`);
  const tw = await mtime(webpPath);
  if (!tw) return;
  if ((await mtime(avifPath)) >= tw) { stats.saltati++; return; }
  const file = sources[id];
  if (!file) return;
  const webp = await readFile(webpPath);
  const { width: ww, height: wh } = await sharp(webp).metadata();
  const ref = await sharp(join(cache, file), { failOn: "none" }).rotate().resize({ width: w, withoutEnlargement: true, kernel: "lanczos3" }).toBuffer();
  const refL = await luma(ref, ww, wh);
  const target = ssim(refL, await luma(webp, ww, wh), ww, wh);
  let best;
  for (const q of QUALITA) {
    const avif = await sharp(ref).avif({ quality: q, effort: 4, chromaSubsampling: "4:2:0" }).toBuffer();
    best = { avif, q };
    if (ssim(refL, await luma(avif, ww, wh), ww, wh) >= target - TOLLERANZA) break;
  }
  await writeFile(avifPath, best.avif);
  stats.creati++; stats.webp += webp.length; stats.avif += best.avif.length;
  stats.qualita[best.q] = (stats.qualita[best.q] ?? 0) + 1;
}

const jobs = Object.entries(manifest).flatMap(([id, m]) => m.widths.map((w) => [id, w]));
let done = 0;
await Promise.all(Array.from({ length: 6 }, async () => {
  while (jobs.length) {
    const [id, w] = jobs.shift();
    try { await one(id, w); } catch (e) { stats.errori++; console.warn("ERRORE", id, w, e.message); }
    if (++done % 200 === 0) console.log(`… ${done} file`);
  }
}));

// "avif": true solo se esistono tutte le larghezze
for (const [id, m] of Object.entries(manifest)) {
  const all = await Promise.all(m.widths.map((w) => mtime(join(outDir, `${id}-${w}.avif`))));
  if (all.every(Boolean)) m.avif = true; else delete m.avif;
}
await writeFile(manifestPath, JSON.stringify(manifest, null, 1));
const pct = stats.webp ? ((stats.avif / stats.webp) * 100).toFixed(0) : "-";
console.log(`AVIF creati ${stats.creati}, già aggiornati ${stats.saltati}, errori ${stats.errori}; peso AVIF = ${pct}% del WebP sui file creati; qualità usate`, stats.qualita);
