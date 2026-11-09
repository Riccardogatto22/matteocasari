"use client"

import { useLayoutEffect, useRef, useState } from "react"
import TiltStackScroll, { type TiltStackCard } from "./tilt-stack-scroll"

export type ProjectCard = TiltStackCard & { cat: string }
export type Categoria = { label: string; value: string; count: number }

const MONO = "var(--font-mono, 'Montserrat Variable', ui-sans-serif, system-ui, sans-serif)"

// Barra filtri sticky sotto la navbar + pila di card filtrata per categoria.
const CSS =
  ".ps-bar{position:sticky;top:4.5rem;z-index:50;background:rgba(255,255,255,.88);" +
  "-webkit-backdrop-filter:blur(16px) saturate(1.4);backdrop-filter:blur(16px) saturate(1.4);box-shadow:0 1px 0 rgba(10,10,10,.07)}" +
  ".ps-row{max-width:1072px;margin:0 auto;display:flex;flex-wrap:nowrap;gap:8px;overflow-x:auto;padding:12px 16px;scrollbar-width:none}" +
  ".ps-row::-webkit-scrollbar{display:none}" +
  // Su mobile la riga scorre in orizzontale con una sfumatura a destra; su desktop va a capo così sono tutte visibili.
  "@media (max-width:1023px){.ps-row{-webkit-mask-image:linear-gradient(90deg,#000 88%,transparent);mask-image:linear-gradient(90deg,#000 88%,transparent)}}" +
  "@media (min-width:1024px){.ps-row{flex-wrap:wrap;overflow-x:visible}}" +
  ".ps-btn{display:inline-flex;align-items:center;gap:8px;white-space:nowrap;border:1px solid #e6e4e0;border-radius:999px;" +
  "padding:9px 15px;font:700 11px/1 " + MONO + ";letter-spacing:.1em;text-transform:uppercase;color:#0a0a0a;background:transparent;cursor:pointer;transition:background .2s,border-color .2s,color .2s}" +
  ".ps-btn:hover{border-color:#0a0a0a}" +
  ".ps-btn[aria-pressed='true']{background:#0a0a0a;color:#fff;border-color:#0a0a0a}" +
  ".ps-dot{width:8px;height:8px;border-radius:2px;background:#c21c41}" +
  ".ps-btn[aria-pressed='true'] .ps-dot{background:#fff}" +
  ".ps-n{opacity:.5}"

export default function ProjectStack({
  categories,
  cards,
  logoSrc,
  topOffset = "8rem",
}: {
  categories: Categoria[]
  cards: ProjectCard[]
  logoSrc?: string
  topOffset?: string
}) {
  const [active, setActive] = useState("")
  const wrap = useRef(null as HTMLDivElement | null)
  const bar = useRef(null as HTMLDivElement | null)
  // L'offset del deck si adatta all'altezza reale della barra (che su desktop va a capo e diventa più alta),
  // così la pila parte sempre sotto la barra e nessuna card resta tagliata.
  const [offset, setOffset] = useState(topOffset)
  const filtered = active ? cards.filter((c) => c.cat === active) : cards
  const label = categories.find((c) => c.value === active)?.label ?? "Tutti i progetti"

  useLayoutEffect(() => {
    const measure = () => {
      const h = bar.current?.offsetHeight ?? 56
      setOffset(72 + h + "px") // 72px = navbar "scorsa" (4.5rem), punto in cui la barra si aggancia
    }
    measure()
    window.addEventListener("resize", measure)
    return () => window.removeEventListener("resize", measure)
  }, [])

  const pick = (value: string) => {
    if (value === active) return
    setActive(value)
    // Riporta la vista all'inizio della pila, così si riparte dalla prima card.
    requestAnimationFrame(() => {
      const el = wrap.current
      if (!el) return
      const y = el.getBoundingClientRect().top + window.scrollY - 64
      window.scrollTo({ top: y, behavior: "smooth" })
    })
  }

  return (
    <div ref={wrap}>
      <style>{CSS}</style>
      <div className="ps-bar" ref={bar}>
        <div className="ps-row" role="toolbar" aria-label="Filtra per categoria">
          {categories.map((c) => (
            <button key={c.value || "all"} type="button" className="ps-btn" aria-pressed={active === c.value} onClick={() => pick(c.value)}>
              {c.value && <span className="ps-dot" aria-hidden="true" />}
              {c.label} <span className="ps-n">{c.count}</span>
            </button>
          ))}
        </div>
      </div>
      <TiltStackScroll
        key={active || "all"}
        topOffset={offset}
        logoSrc={logoSrc}
        eyebrow={active ? "Categoria" : "Tutti i progetti"}
        heading={active ? label : "I progetti dello studio"}
        cards={filtered}
      />
    </div>
  )
}
