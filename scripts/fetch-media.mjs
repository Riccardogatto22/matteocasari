// Genera le immagini del sito dalle foto ORIGINALI di matteocasariarchitetto.weebly.com
// (versione "_orig" a piena risoluzione, scaricata in .media-cache/; mappa in scripts/media-sources.json).
// Fonti: il sito originale dello studio e il materiale fornito direttamente dallo studio (nessun materiale da altri siti).
//
// Per ogni immagine: WebP a 480…2000 px (mai ingrandite), placeholder sfocato (LQIP), colore dominante.
// Output in public/media/, manifest in src/data/media.json.
import { readFile, writeFile, mkdir, access } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const WIDTHS = [480, 800, 1200, 1600, 2000];
const ORIGIN = "https://matteocasariarchitetto.weebly.com/uploads/1/0/1/5/10152267/";
const cache = join(root, ".media-cache");
const outDir = join(root, "public/media");
const manifestPath = join(root, "src/data/media.json");
const sources = JSON.parse(await readFile(join(root, "scripts/media-sources.json"), "utf8"));
const force = process.argv.includes("--force");
const manifest = JSON.parse(await readFile(manifestPath, "utf8").catch(() => "{}"));
const exists = (p) => access(p).then(() => true, () => false);

// Se manca l'originale lo riscarica dal sito dello studio (i video usano l'anteprima pubblica di YouTube)
async function ensure(file) {
  const p = join(cache, file);
  if (await exists(p)) return p;
  const url = file.startsWith("yt-") ? `https://i.ytimg.com/vi/${file.slice(3, -4)}/maxresdefault.jpg` : ORIGIN + file;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`download ${res.status}: ${url}`);
  await mkdir(cache, { recursive: true });
  await writeFile(p, Buffer.from(await res.arrayBuffer()));
  return p;
}

async function processOne(s) {
  const file = await ensure(s.file);
  if (!force && manifest[s.id]?.src === s.file && (await exists(join(outDir, `${s.id}-${manifest[s.id].widths.at(-1)}.webp`)))) {
    manifest[s.id].alt = s.alt;
    return "skip";
  }
  const img = sharp(file, { failOn: "none" }).rotate();
  const { width: W, height: H } = await img.metadata();
  const widths = WIDTHS.filter((w) => w < W);
  if (W <= WIDTHS.at(-1)) widths.push(W);
  await mkdir(dirname(join(outDir, s.id)), { recursive: true });
  for (const w of widths) {
    await img.clone().resize({ width: w, withoutEnlargement: true, kernel: "lanczos3" })
      .webp({ quality: 88, effort: 6, smartSubsample: true })
      .toFile(join(outDir, `${s.id}-${w}.webp`));
  }
  const lqip = await img.clone().resize({ width: 24 }).webp({ quality: 40 }).toBuffer();
  const { dominant: { r, g, b } } = await img.clone().stats();
  manifest[s.id] = { w: W, h: H, widths, alt: s.alt, src: s.file, lqip: `data:image/webp;base64,${lqip.toString("base64")}`, color: `rgb(${r},${g},${b})` };
  return "ok";
}

const counts = { ok: 0, skip: 0, err: 0 };
const queue = [...sources];
await Promise.all(Array.from({ length: 6 }, async () => {
  while (queue.length) {
    const s = queue.shift();
    try { counts[await processOne(s)]++; } catch (e) { console.warn("ERRORE", s.id, e.message); counts.err++; }
  }
}));
const ids = new Set(sources.map((s) => s.id));
const sorted = Object.fromEntries(Object.entries(manifest).filter(([k]) => ids.has(k)).sort(([a], [b]) => a.localeCompare(b)));
await writeFile(manifestPath, JSON.stringify(sorted, null, 1));
console.log("Fatto:", counts);
