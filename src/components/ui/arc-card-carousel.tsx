"use client"

import * as React from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

/**
 * Arc Card Carousel — foto appese al cerchione di una ruota il cui mozzo sta
 * fuori dal bordo sinistro, così si vede solo un arco gentile di card. La card
 * sull'equatore della ruota è distesa; quella sopra si inclina indietro e
 * quella sotto in avanti, ciascuna girata verso il mozzo.
 *
 * È lo scroll della pagina a muoverla: il palco si fissa mentre scorri la
 * sezione, la ruota gira una card per tratto di scroll e, quando ti fermi, si
 * assesta sulla più vicina. Accanto alla card distesa compaiono numero,
 * titolo e una riga di dettaglio.
 *
 * Adattamento per questo sito: le card sono in bianco e nero e quella in primo
 * piano (distesa) torna a colori, come tutte le immagini della home.
 */

// Solo nel browser: in fase di build (SSR) gsap/ScrollTrigger non vanno registrati.
if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger)

export type ArcCardItem = {
  src: string
  /** srcset opzionale: la card è piccola, quindi il browser sceglie un file leggero. */
  srcSet?: string
  alt?: string
  /** Mostrato accanto alla card distesa. Senza titoli la didascalia è omessa. */
  title?: string
  /** Una riga piccola sotto il titolo. */
  meta?: string
}

export type ArcCardCarouselProps = {
  items: ArcCardItem[]
  /** Altezza del palco fissato. **Deve essere una lunghezza definita.** */
  height?: string
  /** Scroll per card, come frazione dell'altezza del palco. */
  scrollPerCard?: number
  /** Come sopra, sugli schermi sotto i 768 px (pagina più corta su smartphone). */
  scrollPerCardMobile?: number
  /** Gradi della ruota fra card vicine. */
  step?: number
  /** Raggio degli angoli della card in px. */
  radius?: number
  /** Mostra numero, titolo e dettaglio accanto alla card distesa. */
  caption?: boolean
  /** Scroll infinito: oltre l'ultima card la ruota torna alla prima. */
  loop?: boolean
  onIndexChange?: (index: number) => void
  ariaLabel?: string
  className?: string
}

// #region wheel
/** Dove sta l'elemento `i` rispetto alla posizione, riportato in [-n/2, n/2). */
export function offsetOf(i: number, pos: number, n: number): number {
  if (n <= 0) return 0
  const d = (((i - pos) % n) + n) % n
  return d >= n / 2 ? d - n : d
}

/** Card sul cerchione: la lista ripetuta ad almeno dieci, così il wrap avviene fuori campo. */
export function ringSize(len: number): number {
  return len > 0 ? Math.ceil(10 / len) * len : 0
}

export function wrapIndex(i: number, n: number): number {
  if (n <= 0) return 0
  return ((Math.round(i) % n) + n) % n
}

/**
 * Proporzioni misurate sul riferimento a 680px di altezza: la card distesa è
 * 0.30 dell'altezza larga, il suo centro 0.284 dal bordo sinistro e il mozzo
 * 0.71 dell'altezza dietro. `u` è quell'altezza, ridotta sui palchi stretti.
 */
export function geometry(w: number, h: number) {
  const u = Math.min(h, w / 0.47)
  const cardW = 0.3 * u
  const radius = 0.71 * u
  // Mozzo posizionato così che la card distesa (centro dell'arco) cada al centro orizzontale del palco.
  return { cardW, cardH: cardW / 1.65, radius, hubX: w * 0.5 - radius, hubY: 0.475 * h }
}

/** Centro e rotazione (gradi) di una card `d` passi dopo quella distesa. */
export function place(d: number, stepDeg: number, g: { radius: number; hubX: number; hubY: number }) {
  const deg = -d * stepDeg
  const a = (deg * Math.PI) / 180
  return { x: g.hubX + g.radius * Math.cos(a), y: g.hubY + g.radius * Math.sin(a), rot: deg }
}

/** Passi della card lungo la sezione. */
export function spans(count: number, loop: boolean): number {
  return Math.max(0, loop ? count : count - 1)
}

/** Posizione della ruota per un progress di scroll (0-1) dopo `laps` giri. */
export function positionAt(progress: number, laps: number, steps: number): number {
  return (progress + laps) * steps
}

/** Offset di scroll dentro la sezione che porta distesa la card `i`. */
export function scrollFor(i: number, steps: number, start: number, end: number): number {
  return steps > 0 ? start + (i / steps) * (end - start) : start
}
// #endregion

const CSS =
  // Lunghezza della sezione: scroll per card diverso fra desktop e smartphone, deciso dal CSS
  // così è già giusto prima che il componente si idrati (ScrollTrigger misura la sezione già finale).
  ".acc-track{position:relative;background:var(--color-background);--acc-spc:var(--acc-spc-d)}" +
  "@media (max-width:767.98px){.acc-track{--acc-spc:var(--acc-spc-m)}}" +
  ".acc-stage{position:sticky;top:0;overflow:hidden}" +
  ".acc-card{position:absolute;left:0;top:0;width:0;height:0;overflow:hidden;will-change:transform;cursor:pointer;" +
  "box-shadow:0 1px 2px rgba(0,0,0,.08),0 14px 34px -10px rgba(0,0,0,.38);background:var(--color-border)}" +
  ".acc-card>img{display:block;width:100%;height:100%;max-width:none;object-fit:cover;pointer-events:none;" +
  "filter:grayscale(1);transition:filter .7s ease}" +
  ".acc-card[data-flat]>img{filter:grayscale(0)}" +
  ".acc-card:focus-visible{outline:2px solid var(--color-primary);outline-offset:3px}" +
  // Didascalia centrata in basso (numero, titolo, dettaglio), come il resto dei testi del sito.
  ".acc-cap{position:absolute;left:0;right:0;bottom:0;text-align:center;color:var(--color-foreground);pointer-events:none;" +
  "padding:72px 20px 28px;background:linear-gradient(to top,var(--color-background) 34%,transparent)}" +
  ".acc-num{font-size:13px;letter-spacing:.08em;font-variant-numeric:tabular-nums;color:var(--color-muted-foreground);margin:0 0 14px}" +
  ".acc-title{margin:0;font-size:clamp(30px,5vw,66px);line-height:1;letter-spacing:-.03em;font-weight:500}" +
  ".acc-meta{margin:14px 0 0;font-size:15px;color:var(--color-muted-foreground)}" +
  ".acc-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}"

export default function ArcCardCarousel({
  items,
  height = "100svh",
  scrollPerCard = 0.6,
  scrollPerCardMobile,
  step = 14,
  radius = 10,
  caption = true,
  loop = true,
  onIndexChange,
  ariaLabel = "Carosello di immagini",
  className = "",
}: ArcCardCarouselProps) {
  const count = items.length
  const n = ringSize(count)
  const cards = React.useMemo(() => Array.from({ length: n }, (_, i) => items[i % count]), [items, n, count])
  const trackRef = React.useRef(null as HTMLDivElement | null)
  const stageRef = React.useRef(null as HTMLDivElement | null)
  const capRef = React.useRef(null as HTMLDivElement | null)
  const cardRefs = React.useRef([] as (HTMLDivElement | null)[])
  const pos = React.useRef({ v: 0 })
  const st = React.useRef(null as ScrollTrigger | null)
  const geo = React.useRef(geometry(1, 1))
  const [index, setIndex] = React.useState(0)
  const [narrow, setNarrow] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)
  const onIndexRef = React.useRef(onIndexChange)
  onIndexRef.current = onIndexChange
  const showCaption = caption && items.some((it) => it.title)

  // La didascalia è centrata in basso via CSS: nessun posizionamento laterale calcolato.
  const placeCaption = React.useCallback(() => {}, [])

  const render = React.useCallback(() => {
    const g = geo.current
    const p = pos.current.v
    for (let i = 0; i < n; i++) {
      const el = cardRefs.current[i]
      if (!el) continue
      const d = offsetOf(i, p, n)
      const c = place(d, step, g)
      el.style.transform =
        "translate3d(" + (c.x - g.cardW / 2).toFixed(2) + "px," + (c.y - g.cardH / 2).toFixed(2) + "px,0) rotate(" + c.rot.toFixed(3) + "deg)"
      // Le card precedenti (sotto) coprono le successive, come nel riferimento.
      el.style.zIndex = String(Math.round((n - d) * 10))
      // La card distesa (al centro dell'arco) torna a colori.
      if (Math.abs(d) < 0.5) el.setAttribute("data-flat", "")
      else el.removeAttribute("data-flat")
    }
    const now = wrapIndex(p, count)
    setIndex((prev) => (prev === now ? prev : now))
  }, [n, count, step])

  React.useEffect(() => {
    onIndexRef.current?.(index)
  }, [index])

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const on = () => setReduced(mq.matches)
    on()
    mq.addEventListener("change", on)
    return () => mq.removeEventListener("change", on)
  }, [])

  // Dimensioni: ogni lunghezza è una frazione dell'altezza del palco.
  React.useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const ro = new ResizeObserver(() => {
      const g = geometry(el.clientWidth, el.clientHeight)
      geo.current = g
      for (const c of cardRefs.current) {
        if (!c) continue
        c.style.width = g.cardW + "px"
        c.style.height = g.cardH + "px"
      }
      placeCaption()
      setNarrow(el.clientWidth < 0.9 * el.clientHeight || el.clientWidth < 640)
      render()
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [render, placeCaption])

  React.useLayoutEffect(placeCaption, [showCaption, placeCaption])

  // Lo scroll gira la ruota; quando molli si assesta sulla card più vicina.
  const steps = spans(count, loop)
  React.useEffect(() => {
    const track = trackRef.current
    if (!track || count < 2) return
    let laps = 0
    let target = 0
    const trigger = ScrollTrigger.create({
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      snap: reduced ? undefined : { snapTo: 1 / steps, duration: { min: 0.5, max: 1.4 }, delay: 0.12, ease: "power2.inOut" },
      onUpdate: (self) => {
        // Loop: il fondo della sezione è identico alla cima, quindi salta lì invisibilmente.
        if (loop && self.progress >= 1 && self.direction > 0) {
          laps += 1
          self.scroll(self.start + 1)
          return
        }
        target = positionAt(self.progress, laps, steps)
      },
    })
    // In cima non c'è scroll per far scattare onUpdate, quindi una rotella in su fa il wrap.
    const onWheel = (e: WheelEvent) => {
      if (!loop || e.deltaY >= 0 || trigger.scroll() > trigger.start + 1) return
      const r = track.getBoundingClientRect()
      if (r.top > 1 || r.bottom < window.innerHeight - 1) return
      laps -= 1
      trigger.scroll(trigger.end - 1)
    }
    window.addEventListener("wheel", onWheel, { passive: true })
    target = positionAt(trigger.progress, 0, steps)
    pos.current.v = target
    const tick = (_t: number, dt: number) => {
      const p = pos.current.v
      const next = reduced ? target : p + (target - p) * (1 - Math.exp(-dt / 110))
      if (Math.abs(next - p) < 1e-4 && next === target) return
      pos.current.v = Math.abs(target - next) < 1e-4 ? target : next
      render()
    }
    gsap.ticker.add(tick)
    st.current = trigger
    render()
    return () => {
      gsap.ticker.remove(tick)
      window.removeEventListener("wheel", onWheel)
      trigger.kill()
      st.current = null
    }
  }, [count, steps, loop, reduced, render])

  // La didascalia entra insieme alla card distesa.
  React.useEffect(() => {
    const cap = capRef.current
    if (!cap || reduced) return
    const tw = gsap.fromTo(
      cap.querySelectorAll(".acc-num,.acc-title,.acc-meta"),
      { y: 14, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power2.out", stagger: 0.05 },
    )
    return () => void tw.kill()
  }, [index, reduced])

  const bringFlat = (i: number) => {
    const s = st.current
    if (!s) return
    window.scrollTo({ top: scrollFor(i % count, steps, s.start, s.end), behavior: reduced ? "auto" : "smooth" })
  }

  const current = items[index]
  return (
    <div
      ref={trackRef}
      className={"acc-track " + className}
      style={
        {
          height: "calc(" + height + " * (1 + " + steps + " * var(--acc-spc)))",
          "--acc-spc-d": scrollPerCard,
          "--acc-spc-m": scrollPerCardMobile ?? scrollPerCard,
        } as React.CSSProperties
      }
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
    >
      <style>{CSS}</style>
      <div ref={stageRef} className="acc-stage" style={{ height }}>
        {cards.map((it, i) => (
          <div
            key={i}
            ref={(el) => {
              cardRefs.current[i] = el
            }}
            className="acc-card"
            style={{ borderRadius: radius }}
            role="button"
            tabIndex={i < count ? 0 : -1}
            aria-roledescription="slide"
            aria-label={(it.title ?? it.alt ?? "Card") + ", " + ((i % count) + 1) + " di " + count}
            onClick={() => bringFlat(i)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                bringFlat(i)
              }
            }}
          >
            <img
              src={it.src}
              srcSet={it.srcSet}
              sizes={it.srcSet ? "(max-width: 767px) 64vw, 32vh" : undefined}
              alt={it.alt ?? ""}
              draggable={false}
              decoding="async"
              loading={i < 3 || i >= n - 1 ? "eager" : "lazy"}
            />
          </div>
        ))}
        {showCaption && current && (
          <div ref={capRef} className="acc-cap" data-narrow={narrow ? "" : undefined} style={{ zIndex: n * 20 }}>
            <p className="acc-num">
              {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </p>
            {current.title && <h3 className="acc-title">{current.title}</h3>}
            {current.meta && <p className="acc-meta">{current.meta}</p>}
          </div>
        )}
        <p className="acc-sr" aria-live="polite">
          {count ? "Card " + (index + 1) + " di " + count + (current?.title ? ": " + current.title : "") : ""}
        </p>
      </div>
    </div>
  )
}
