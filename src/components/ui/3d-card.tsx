"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Card progetto con effetto tilt 3D all'hover (framer-motion), adattata allo stile
 * editoriale del sito Matteo Casari: immagine del progetto, velatura scura, categoria
 * in alto a sinistra, freccia in alto a destra e azione "Scopri il progetto" in basso.
 * Tutta la card porta alla pagina del progetto.
 */
export interface ProjectCard3DProps {
  /** Nome del progetto */
  title: string;
  /** Luogo / sottotitolo, es. "San Possidonio (MO)" */
  subtitle: string;
  /** URL immagine (versione media) */
  imageUrl: string;
  /** srcset responsive per la massima qualità */
  srcSet?: string;
  /** srcset AVIF (stesse larghezze, fedeltà almeno pari al WebP): servito ai browser che lo supportano */
  avifSrcSet?: string;
  /** sizes per il srcset */
  sizes?: string;
  /** Categoria del progetto (etichetta in alto a sinistra) */
  category?: string;
  /** Testo dell'azione in basso */
  actionText?: string;
  /** Pagina del progetto */
  href: string;
  className?: string;
}

export const ProjectCard3D = React.forwardRef<HTMLDivElement, ProjectCard3DProps>(
  ({ title, subtitle, imageUrl, srcSet, avifSrcSet, sizes, category, actionText = "Scopri il progetto", href, className }, ref) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 15, stiffness: 150 };
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    const rotateX = useTransform(springY, [-0.5, 0.5], ["9deg", "-9deg"]);
    const rotateY = useTransform(springX, [-0.5, 0.5], ["-9deg", "9deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      const { width, height, left, top } = e.currentTarget.getBoundingClientRect();
      mouseX.set((e.clientX - left) / width - 0.5);
      mouseY.set((e.clientY - top) / height - 0.5);
    };
    const handleMouseLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };

    return (
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={cn("group relative aspect-[4/5] w-full rounded-2xl bg-ink", className)}
      >
        <div
          style={{ transformStyle: "preserve-3d" }}
          className="absolute inset-0 overflow-hidden rounded-2xl shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]"
        >
          <picture>
            {avifSrcSet && <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />}
            <img
              src={imageUrl}
              srcSet={srcSet}
              sizes={sizes}
              alt={`${title}, ${subtitle}`}
              loading="lazy"
              decoding="async"
              className="gray-img absolute inset-0 size-full object-cover"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/30" />

          {/* contenuto */}
          <div className="relative flex h-full flex-col justify-between p-5 text-white">
            <div className="flex items-start justify-between gap-3">
              {category ? (
                <span
                  style={{ transform: "translateZ(50px)" }}
                  className="rounded-full bg-white/15 px-3 py-1 font-mono text-[0.6rem] uppercase tracking-[0.14em] backdrop-blur-sm ring-1 ring-inset ring-white/20"
                >
                  {category}
                </span>
              ) : (
                <span />
              )}
              <motion.a
                href={href}
                aria-label={`Apri il progetto: ${title}`}
                whileHover={{ scale: 1.1, rotate: "3deg" }}
                whileTap={{ scale: 0.92 }}
                style={{ transform: "translateZ(60px)" }}
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/15 ring-1 ring-inset ring-white/25 backdrop-blur-sm transition-colors hover:bg-white hover:text-ink"
              >
                <ArrowUpRight className="size-5" />
              </motion.a>
            </div>

            <div>
              <motion.h3 style={{ transform: "translateZ(55px)" }} className="text-[1.5rem] font-bold leading-tight tracking-[-0.02em]">
                {title}
              </motion.h3>
              <motion.p style={{ transform: "translateZ(45px)" }} className="mt-1 text-sm font-light text-white/75">
                {subtitle}
              </motion.p>
              <motion.a
                href={href}
                style={{ transform: "translateZ(45px)" }}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-white/10 py-3 text-center font-mono text-xs font-semibold uppercase tracking-[0.12em] ring-1 ring-inset ring-white/20 backdrop-blur-md transition-colors hover:bg-white hover:text-ink"
              >
                {actionText}
                <ArrowUpRight className="size-4" />
              </motion.a>
            </div>
          </div>
        </div>
      </motion.div>
    );
  },
);
ProjectCard3D.displayName = "ProjectCard3D";
