'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import DustParticles from './dust-particles'

export default function Hero({ started }: { started: boolean }) {
  const root = useRef<HTMLDivElement>(null)

  // Entrance animation once the intro finishes
  useEffect(() => {
    if (!started || !root.current) return
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .fromTo(
          '.hero-img-wrap',
          { scale: 1.15, filter: 'brightness(0.4)' },
          { scale: 1, filter: 'brightness(1)', duration: 2.2 }
        )
        .fromTo(
          '.hero-line',
          { yPercent: 110 },
          { yPercent: 0, duration: 1.2, stagger: 0.12 },
          '-=1.6'
        )
        .fromTo(
          '.hero-fade',
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 1, stagger: 0.15 },
          '-=0.8'
        )
    }, root)
    return () => ctx.revert()
  }, [started])

  // Mouse parallax — layers move at different depths
  useEffect(() => {
    const el = root.current
    if (!el) return
    const layers = el.querySelectorAll<HTMLElement>('[data-depth]')
    const setters = Array.from(layers).map((layer) => ({
      x: gsap.quickTo(layer, 'x', { duration: 1.2, ease: 'power3.out' }),
      y: gsap.quickTo(layer, 'y', { duration: 1.2, ease: 'power3.out' }),
      depth: parseFloat(layer.dataset.depth || '0'),
    }))
    const onMove = (e: MouseEvent) => {
      const cx = e.clientX / window.innerWidth - 0.5
      const cy = e.clientY / window.innerHeight - 0.5
      for (const s of setters) {
        s.x(cx * s.depth * -60)
        s.y(cy * s.depth * -40)
      }
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <section
      ref={root}
      className="sticky top-0 flex min-h-screen items-center overflow-hidden bg-[#0e0c0a]"
      aria-label="BOGATOFF — главная сцена"
    >
      {/* background layer — moves independently */}
      <div
        data-depth="0.3"
        className="absolute inset-[-4%] bg-[radial-gradient(ellipse_at_70%_40%,#2a2018_0%,#0e0c0a_65%)]"
      />

      {/* volumetric light rays */}
      <div
        data-depth="0.5"
        className="pointer-events-none absolute right-[8%] top-[-20%] h-[140%] w-[45%] rotate-[18deg] bg-gradient-to-b from-[#d4af6a]/12 via-[#d4af6a]/4 to-transparent blur-3xl"
      />
      <div
        data-depth="0.7"
        className="pointer-events-none absolute right-[28%] top-[-10%] h-[120%] w-[12%] rotate-[22deg] bg-gradient-to-b from-[#f5e3b3]/8 to-transparent blur-2xl"
      />

      {/* model image */}
      <div
        data-depth="0.8"
        className="hero-img-wrap absolute inset-y-0 right-0 w-full md:w-[58%]"
      >
        <img
          src="/images/hero-model.png"
          alt="Модель в тёмно-синей льняной рубашке BOGATOFF"
          className="h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0e0c0a] via-[#0e0c0a]/60 to-transparent md:via-[#0e0c0a]/20" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0e0c0a] to-transparent" />
      </div>

      {/* floating dust */}
      <DustParticles density={45} className="z-10 mix-blend-screen" />

      {/* content */}
      <div
        data-depth="1.2"
        className="relative z-20 mx-auto w-full max-w-7xl px-6 md:px-12"
      >
        <div className="max-w-xl">
          <div className="overflow-hidden">
            <p className="hero-line text-[11px] uppercase tracking-[0.45em] text-[#d4af6a]">
              Бутик мужской и женской одежды
            </p>
          </div>
          <div className="mt-6 overflow-hidden">
            <h1 className="hero-line font-serif text-6xl leading-none tracking-[0.06em] text-foreground md:text-8xl">
              BOGATOFF
            </h1>
          </div>
          <div className="mt-3 overflow-hidden">
            <p className="hero-line font-serif text-xl tracking-[0.14em] text-foreground/85 md:text-3xl">
              ОТ КЛАССИКИ ДО SMART CASUAL
            </p>
          </div>

          <p className="hero-fade mt-8 max-w-xs text-sm leading-relaxed text-muted-foreground text-pretty">
            Стиль, качество и комфорт для тех, кто выбирает лучшее.
          </p>

          <div className="hero-fade mt-10 flex flex-wrap items-center gap-8">
            <a
              href="#collection"
              className="gold-sweep-hover group inline-flex items-center gap-4 border border-[#d4af6a]/50 px-8 py-4 text-[11px] uppercase tracking-[0.35em] text-[#e8d9b5] transition-colors duration-500 hover:border-[#d4af6a]"
            >
              Смотреть коллекцию
              <span
                aria-hidden="true"
                className="transition-transform duration-500 group-hover:translate-x-1.5"
              >
                →
              </span>
            </a>
            <a
              href="#lookbook"
              className="group inline-flex items-center gap-4 text-[11px] uppercase tracking-[0.35em] text-foreground/70 transition-colors hover:text-foreground"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 transition-all duration-500 group-hover:border-[#d4af6a] group-hover:shadow-[0_0_24px_rgba(212,175,106,0.25)]">
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M3 1.5 L10.5 6 L3 10.5 Z" />
                </svg>
              </span>
              Смотреть lookbook
            </a>
          </div>

          <div className="hero-fade mt-14 flex items-center gap-6 text-xs tracking-[0.2em]">
            <span className="border-b border-[#d4af6a] pb-1 text-foreground">
              01
            </span>
            <span className="text-muted-foreground/60">02</span>
            <span className="text-muted-foreground/60">03</span>
          </div>
        </div>
      </div>

      {/* scroll hint */}
      <div className="hero-fade absolute bottom-8 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex">
        <span className="text-[9px] uppercase tracking-[0.4em] text-muted-foreground/70">
          Scroll
        </span>
        <span className="h-10 w-px animate-pulse bg-gradient-to-b from-[#d4af6a] to-transparent" />
      </div>
    </section>
  )
}
