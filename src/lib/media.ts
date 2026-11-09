// Accesso alle immagini generate da scripts/fetch-media.mjs (public/media + src/data/media.json).
import manifest from "../data/media.json";

export type Media = { w: number; h: number; widths: number[]; alt: string; src: string; lqip: string; color: string; og?: boolean; avif?: boolean };
const M = manifest as Record<string, Media>;

export function media(id: string) {
  const m = M[id];
  if (!m) throw new Error(`Immagine non trovata nel manifest: ${id}`);
  const url = (w: number) => `/media/${id}-${w}.webp`;
  const largest = m.widths[m.widths.length - 1];
  const mid = m.widths.find((w) => w >= 1200) ?? largest;
  return {
    ...m,
    id,
    url,
    src: url(mid),
    large: url(largest),
    srcset: m.widths.map((w) => `${url(w)} ${w}w`).join(", "),
    // versioni AVIF (scripts/avif-media.mjs): stesse larghezze, fedeltà all'originale almeno pari al WebP
    avifSrcset: m.avif ? m.widths.map((w) => `/media/${id}-${w}.avif ${w}w`).join(", ") : undefined,
    ratio: m.w / m.h,
    portrait: m.h > m.w * 1.05,
  };
}

export const allMedia = () => Object.keys(M).map(media);
