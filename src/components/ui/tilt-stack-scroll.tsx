"use client"

import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export type TiltStackCard = {
  title: string
  /** Riga piccola sopra il titolo, es. "Mirandola, 2026". */
  kicker?: string
  description: string
  image: string
  /** Versioni responsive (WebP) e AVIF dell'immagine, se disponibili. */
  srcSet?: string
  avifSrcSet?: string
  alt?: string
  /** Etichette brevi sotto il testo. */
  tags?: string[]
  /** Numero grande a destra, es. "€1.840". */
  price?: string
  priceNote?: string
  cta?: string
  href?: string
  /** Colore dei pallini delle etichette e del pulsante. */
  accent?: string
}

export type TiltStackScrollProps = {
  cards: TiltStackCard[]
  eyebrow?: string
  heading?: string
  /** Altezza del palco fissato; la sezione scorre un palco per card. */
  height?: string
  /** Offset dall'alto del palco (es. per lasciare spazio a una barra fissa sopra). */
  topOffset?: string
  /** Se presente, mostra in basso a destra un bottone tondo col logo che riporta alla prima card. */
  logoSrc?: string
  /** Si assesta sulla card più vicina quando lo scroll si ferma. */
  snap?: boolean
  className?: string
}

// #region pose
export const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v)
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

export type Pose = { y: number; scale: number; rx: number; rz: number; shade: number; opacity: number }

/** Dove sta la card i quando lo scroll è a p (0 = prima card, n-1 = ultima).
 *  Una card sale inclinata e girata, si distende, poi si inclina indietro e si
 *  rimpicciolisce mentre le card successive le atterrano sopra. y è una percentuale
 *  dell'altezza della card stessa. */
export function pose(p: number, i: number, reduced: boolean): Pose {
  const enter = i === 0 ? 1 : clamp(p - (i - 1), 0, 1)
  const depth = clamp(p - i, 0, 3)
  if (reduced)
    return { y: 0, scale: 1, rx: 0, rz: 0, shade: Math.min(depth, 1) * 0.5, opacity: enter >= 1 ? 1 : enter }
  const e = easeOut(enter)
  return {
    y: (1 - e) * 130 - depth * 3.2,
    scale: (1 - depth * 0.07) * (0.9 + 0.1 * e),
    rx: (1 - e) * 22 - depth * 9,
    rz: (1 - e) * (i % 2 ? 5 : -5) + 0,
    shade: Math.min(depth, 2) * 0.34,
    opacity: depth > 2.6 ? clamp((3 - depth) / 0.4, 0, 1) : 1,
  }
}

export const toTransform = (q: Pose) =>
  "translate3d(0," + q.y.toFixed(3) + "%,0) perspective(1400px) rotateX(" + q.rx.toFixed(3) + "deg) rotateZ(" + q.rz.toFixed(3) + "deg) scale(" + q.scale.toFixed(4) + ")"

export const pad2 = (n: number) => (n < 10 ? "0" : "") + n
// #endregion

// Font del sito (Montserrat) al posto del serif/mono originali.
const SERIF = "var(--font-heading, 'Montserrat Variable', ui-sans-serif, system-ui, sans-serif)"
const MONO = "var(--font-mono, 'Montserrat Variable', ui-sans-serif, system-ui, sans-serif)"

// La card è larga al massimo 880px (palco con 16px di margine per lato).
const SIZES = "(min-width: 912px) 880px, calc(100vw - 32px)"

const CSS =
  ".tss-track{position:relative;width:100%}" +
  ".tss-stage{position:sticky;top:0;isolation:isolate;display:flex;flex-direction:column;overflow:hidden;background:var(--color-background);color:var(--color-foreground);box-sizing:border-box;padding:clamp(14px,2.4vh,28px) 16px clamp(14px,2.4vh,26px)}" +
  ".tss-head{position:relative;z-index:5;width:100%;max-width:880px;margin:0 auto 12px;display:flex;align-items:flex-end;justify-content:space-between;gap:20px}" +
  ".tss-eyebrow{font:600 11px/1 " + MONO + ";letter-spacing:.2em;text-transform:uppercase;color:var(--color-muted-foreground);margin:0 0 8px}" +
  ".tss-h{font:600 clamp(22px,3.4vw,42px)/1 " + SERIF + ";letter-spacing:-.02em;margin:0;max-width:18ch;display:flex;flex-wrap:wrap;gap:.04em .3em;align-items:baseline}" +
  ".tss-h span{display:inline-block}" +
  ".tss-count{flex:none;font:500 12px/1 " + MONO + ";letter-spacing:.12em;color:var(--color-muted-foreground);display:flex;align-items:center;gap:12px}" +
  ".tss-count b{font-weight:600;color:var(--color-foreground);font-size:22px;letter-spacing:0}" +
  ".tss-rail{width:90px;height:2px;border-radius:2px;background:var(--color-border);overflow:hidden}" +
  ".tss-rail i{display:block;height:100%;width:100%;background:var(--color-foreground);transform-origin:0 50%;transform:scaleX(0)}" +
  ".tss-deck{flex:1;min-height:0;width:100%;max-width:880px;margin:clamp(10px,1.8vh,22px) auto 0;display:flex;align-items:center;justify-content:center}" +
  // Cornice panoramica (16:9): la card non è più una fascia larghissima, così le immagini si vedono bene.
  ".tss-frame{position:relative;width:min(880px,100%);aspect-ratio:16/9;max-height:100%}" +
  // Su mobile la card è più alta (4:5) per fare spazio ai testi sotto l'immagine.
  "@media (max-width:640px){.tss-frame{aspect-ratio:4/5}}" +
  ".tss-card{position:absolute;inset:0;border-radius:30px;overflow:hidden;transform-origin:50% 0;will-change:transform;backface-visibility:hidden;background:#0c0c0e;color:#fff;" +
  "box-shadow:0 1px 0 rgba(255,255,255,.18) inset,0 0 0 1px rgba(0,0,0,.08),0 50px 90px -40px rgba(8,10,20,.55),0 18px 40px -20px rgba(8,10,20,.45)}" +
  // Immagini in bianco e nero di default; la card in cima (attiva) torna a colori.
  ".tss-card picture{display:contents}" +
  ".tss-card img{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;display:block;transform:scale(1.06);filter:grayscale(1);transition:filter .6s ease}" +
  ".tss-card[data-active] img{filter:grayscale(0)}" +
  ".tss-card::before{content:'';position:absolute;inset:0;z-index:1;background:linear-gradient(90deg,rgba(6,7,12,.82) 0%,rgba(6,7,12,.55) 38%,rgba(6,7,12,0) 70%),linear-gradient(0deg,rgba(6,7,12,.6),rgba(6,7,12,0) 45%)}" +
  ".tss-shade{position:absolute;inset:0;z-index:4;background:#05060a;opacity:0;pointer-events:none}" +
  ".tss-body{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;justify-content:space-between;padding:clamp(22px,3.4vw,44px)}" +
  ".tss-top{display:flex;justify-content:space-between;align-items:flex-start;gap:16px}" +
  ".tss-num{font:600 clamp(40px,6vw,78px)/.8 " + SERIF + ";letter-spacing:-.04em;color:rgba(255,255,255,.92);font-feature-settings:'lnum'}" +
  ".tss-kick{font:600 11px/1 " + MONO + ";letter-spacing:.18em;text-transform:uppercase;padding:9px 12px;border-radius:999px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.18);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);white-space:nowrap}" +
  ".tss-bottom{display:flex;align-items:flex-end;justify-content:space-between;gap:28px}" +
  ".tss-copy{max-width:470px}" +
  ".tss-title{font:600 clamp(24px,3.4vw,46px)/1 " + SERIF + ";letter-spacing:-.02em;margin:0 0 12px}" +
  ".tss-desc{font:400 clamp(14px,1.3vw,16px)/1.55 " + MONO + ";color:rgba(255,255,255,.8);margin:0 0 18px}" +
  ".tss-tags{display:flex;flex-wrap:wrap;gap:8px;margin:0;padding:0;list-style:none}" +
  ".tss-tags li{display:flex;align-items:center;gap:7px;font:600 12px/1 " + MONO + ";padding:8px 11px;border-radius:999px;background:rgba(0,0,0,.28);border:1px solid rgba(255,255,255,.14)}" +
  ".tss-tags li::before{content:'';width:6px;height:6px;border-radius:50%;background:var(--tss-accent)}" +
  ".tss-buy{flex:none;text-align:right}" +
  ".tss-price{font:600 clamp(28px,3.4vw,44px)/1 " + SERIF + ";letter-spacing:-.02em}" +
  ".tss-note{display:block;font:600 11px/1 " + MONO + ";letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.6);margin:8px 0 16px}" +
  ".tss-cta{display:inline-flex;align-items:center;gap:10px;font:700 14px/1 " + MONO + ";color:#fff;background:var(--tss-accent);padding:14px 18px;border-radius:999px;text-decoration:none;border:0;cursor:pointer;" +
  "box-shadow:0 1px 0 rgba(255,255,255,.35) inset,0 10px 24px -10px var(--tss-accent);transition:transform .35s cubic-bezier(.34,1.56,.64,1),box-shadow .3s}" +
  ".tss-cta:hover{transform:translateY(-2px) scale(1.03)}" +
  ".tss-cta:active{transform:scale(.97)}" +
  ".tss-cta:focus-visible{outline:2px solid #fff;outline-offset:3px}" +
  ".tss-cta svg{transition:transform .35s cubic-bezier(.34,1.56,.64,1)}" +
  ".tss-cta:hover svg{transform:translateX(3px)}" +
  // Bottone tondo col logo (B/N) e anello di progresso che si riempe scorrendo; riporta alla prima card.
  ".tss-home{position:absolute;right:clamp(16px,3vw,28px);bottom:clamp(16px,3vh,26px);z-index:40;display:grid;place-items:center;" +
  "width:clamp(54px,6.8vw,66px);height:clamp(54px,6.8vw,66px);border-radius:999px;background:#fff;border:0;padding:0;cursor:pointer;" +
  "box-shadow:0 12px 28px -12px rgba(8,10,20,.5),0 2px 6px rgba(8,10,20,.12);transition:transform .3s cubic-bezier(.34,1.56,.64,1),box-shadow .3s}" +
  ".tss-home:hover{transform:translateY(-2px) scale(1.05)}" +
  ".tss-home:active{transform:scale(.95)}" +
  ".tss-home:focus-visible{outline:2px solid var(--color-foreground);outline-offset:3px}" +
  ".tss-ring{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg);pointer-events:none}" +
  ".tss-ring circle{fill:none;stroke-width:6}" +
  ".tss-ring-bg{stroke:color-mix(in srgb,var(--color-foreground) 14%,transparent)}" +
  ".tss-ring-fg{stroke:var(--color-foreground);stroke-linecap:round;stroke-dasharray:289;stroke-dashoffset:289;transition:stroke-dashoffset .18s linear}" +
  ".tss-home>img{position:relative;width:60%;height:60%;object-fit:contain;border-radius:5px;pointer-events:none;filter:grayscale(1)}" +
  "@media (max-width:640px){.tss-home{bottom:92px}}" +
  "@media (max-width:640px){.tss-bottom{flex-direction:column;align-items:flex-start;gap:18px}.tss-buy{text-align:left;display:flex;align-items:center;gap:16px;width:100%;justify-content:space-between}.tss-note{margin:6px 0 0}" +
  ".tss-card::before{background:linear-gradient(0deg,rgba(6,7,12,.92) 0%,rgba(6,7,12,.6) 55%,rgba(6,7,12,.1) 100%)}.tss-desc{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}.tss-head{flex-direction:column;align-items:flex-start;gap:14px}.tss-card{border-radius:24px}}" +
  "@media (prefers-reduced-motion:reduce){.tss-cta,.tss-cta svg{transition:none}}"

export default function TiltStackScroll({
  cards,
  eyebrow = "Progetti",
  heading = "Alcuni progetti, da vicino",
  height = "100svh",
  topOffset = "0px",
  logoSrc,
  snap = true,
  className = "",
}: TiltStackScrollProps) {
  const track = useRef(null as HTMLDivElement | null)
  const els = useRef([] as (HTMLElement | null)[])
  const shades = useRef([] as (HTMLDivElement | null)[])
  const count = useRef(null as HTMLElement | null)
  const rail = useRef(null as HTMLElement | null)
  const ring = useRef(null as SVGCircleElement | null)
  const headWords = useRef(null as HTMLHeadingElement | null)
  const n = cards.length
  const RING_R = 46
  const RING_C = 2 * Math.PI * RING_R
  // Caricamento progressivo: le immagini partono solo per le card raggiunte + 2 di anticipo
  // (anche nell'HTML iniziale ci sono solo le prime), così la pagina non scarica tutto subito.
  const AHEAD = 2
  const [reach, setReach] = useState(AHEAD)
  const reachRef = useRef(AHEAD)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    let reduced = mq.matches
    let last = -1
    let p = 0

    const paint = () => {
      for (let i = 0; i < n; i++) {
        const el = els.current[i]
        if (!el) continue
        const q = pose(p, i, reduced)
        el.style.transform = toTransform(q)
        el.style.opacity = String(q.opacity)
        const sh = shades.current[i]
        if (sh) sh.style.opacity = String(q.shade)
      }
      const idx = Math.round(p)
      if (idx !== last) {
        last = idx
        if (count.current) count.current.textContent = pad2(idx + 1)
        // La card in cima (attiva) torna a colori, le altre restano in B/N.
        for (let i = 0; i < n; i++) els.current[i]?.toggleAttribute("data-active", i === idx)
        if (idx + AHEAD > reachRef.current) {
          reachRef.current = idx + AHEAD
          setReach(reachRef.current)
        }
      }
      const prog = n > 1 ? clamp(p / (n - 1), 0, 1) : 1
      if (rail.current) rail.current.style.transform = "scaleX(" + prog.toFixed(4) + ")"
      // Anello del bottone: si riempe man mano che scorri tra le card.
      if (ring.current) ring.current.style.strokeDashoffset = String(RING_C * (1 - prog))
    }

    const trigger = ScrollTrigger.create({
      trigger: track.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        p = self.progress * Math.max(n - 1, 0)
        paint()
      },
      snap: snap && !reduced && n > 1 ? { snapTo: 1 / (n - 1), duration: { min: 0.25, max: 0.7 }, delay: 0.08, ease: "power2.inOut" } : undefined,
    })
    paint()

    // Ingresso: le parole del titolo salgono, la prima card atterra da un'inclinazione.
    const ctx = gsap.context(() => {
      if (reduced) return
      const intro = gsap.timeline({ defaults: { ease: "expo.out" } })
      const words = headWords.current ? headWords.current.querySelectorAll(".tss-w") : []
      intro.from(words, { yPercent: 110, opacity: 0, rotate: 4, duration: 1.1, stagger: 0.06 }, 0.1)
      if (els.current[0]) intro.from(els.current[0], { yPercent: 18, rotateX: 18, scale: 0.92, opacity: 0, duration: 1.4, clearProps: "rotateX" }, 0.25)
      intro.eventCallback("onComplete", paint)
    })

    const on = () => {
      reduced = mq.matches
      paint()
    }
    mq.addEventListener("change", on)
    return () => {
      mq.removeEventListener("change", on)
      trigger.kill()
      ctx.revert()
      paint()
    }
  }, [n, snap])

  // Torna alla prima card: riporta lo scroll all'inizio della sezione (progress 0).
  const goHome = () => {
    const el = track.current
    if (!el) return
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    window.scrollTo({ top: el.offsetTop, behavior: smooth ? "smooth" : "auto" })
  }

  return (
    <div ref={track} className={"tss-track " + className} style={{ height: "calc(" + height + " * " + Math.max(n, 1) + ")" }}>
      <style>{CSS}</style>
      <section className="tss-stage" style={{ height: "calc(" + height + " - " + topOffset + ")", top: topOffset }} aria-roledescription="carousel" aria-label={heading}>
        <header className="tss-head">
          <div>
            <p className="tss-eyebrow">{eyebrow}</p>
            <h2 className="tss-h" ref={headWords}>
              {heading.split(" ").map((w, i) => (
                <span key={i} style={{ overflow: "hidden", paddingBottom: 4 }}>
                  <span className="tss-w">{w}</span>
                </span>
              ))}
            </h2>
          </div>
          <div className="tss-count" aria-hidden="true">
            <b ref={count}>01</b> / {pad2(n)}
            <span className="tss-rail">
              <i ref={rail} />
            </span>
          </div>
        </header>
        <div className="tss-deck">
          <div className="tss-frame">
          {cards.map((c, i) => (
            <article
              key={c.title + i}
              className="tss-card"
              ref={(el) => {
                els.current[i] = el
              }}
              style={{ zIndex: i + 1, ["--tss-accent" as string]: c.accent ?? "#c21c41" }}
              aria-roledescription="slide"
              aria-label={pad2(i + 1) + " di " + pad2(n) + ": " + c.title}
            >
              {i <= reach && (
                <picture>
                  {c.avifSrcSet && <source type="image/avif" srcSet={c.avifSrcSet} sizes={SIZES} />}
                  <img src={c.image} srcSet={c.srcSet} sizes={c.srcSet ? SIZES : undefined} alt={c.alt ?? ""} draggable={false} decoding="async" loading={i < 2 ? "eager" : "lazy"} />
                </picture>
              )}
              <div className="tss-body">
                <div className="tss-top">
                  <span className="tss-num">{pad2(i + 1)}</span>
                  {c.kicker && <span className="tss-kick">{c.kicker}</span>}
                </div>
                <div className="tss-bottom">
                  <div className="tss-copy">
                    <h3 className="tss-title">{c.title}</h3>
                    <p className="tss-desc">{c.description}</p>
                    {c.tags && c.tags.length > 0 && (
                      <ul className="tss-tags">
                        {c.tags.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                  {(c.price || c.cta) && (
                    <div className="tss-buy">
                      {c.price && (
                        <div>
                          <div className="tss-price">{c.price}</div>
                          {c.priceNote && <span className="tss-note">{c.priceNote}</span>}
                        </div>
                      )}
                      <a className="tss-cta" href={c.href ?? "#"} onClick={c.href ? undefined : (e) => e.preventDefault()}>
                        {c.cta ?? "Scopri"}
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                          <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </a>
                    </div>
                  )}
                </div>
              </div>
              <div
                className="tss-shade"
                ref={(el) => {
                  shades.current[i] = el
                }}
              />
            </article>
          ))}
          </div>
        </div>
        {logoSrc && (
          <button type="button" className="tss-home" onClick={goHome} aria-label="Torna al primo progetto">
            <svg className="tss-ring" viewBox="0 0 100 100" aria-hidden="true">
              <circle className="tss-ring-bg" cx="50" cy="50" r={RING_R} />
              <circle className="tss-ring-fg" cx="50" cy="50" r={RING_R} ref={ring} />
            </svg>
            <img src={logoSrc} alt="" width="44" height="44" draggable={false} />
          </button>
        )}
      </section>
    </div>
  )
}
