'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FadeUp } from './reveal'

gsap.registerPlugin(ScrollTrigger)

export default function Footer() {
  const engravingRef = useRef<HTMLDivElement>(null)

  // gold light slowly travels across the engraved logo when it enters view
  useEffect(() => {
    const el = engravingRef.current
    if (!el) return
    const light = el.querySelector('[data-engrave-light]')
    if (!light) return
    const ctx = gsap.context(() => {
      const sweep = gsap.fromTo(
        light,
        { xPercent: -120, opacity: 0 },
        {
          xPercent: 320,
          opacity: 1,
          duration: 4,
          ease: 'power1.inOut',
          repeat: -1,
          repeatDelay: 3,
          paused: true,
        }
      )
      ScrollTrigger.create({
        trigger: el,
        start: 'top 90%',
        onEnter: () => sweep.play(),
        onLeaveBack: () => sweep.pause(),
      })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <footer
      id="footer"
      className="relative z-10 border-t border-[#d4af6a]/10 bg-[#0a0908]"
    >
      {/* engraved logo */}
      <div
        ref={engravingRef}
        className="relative overflow-hidden border-b border-white/5 bg-[linear-gradient(180deg,#0e0c0a_0%,#131009_50%,#0a0908_100%)] py-20 md:py-28"
      >
        <h2 className="engraved select-none text-center font-serif text-[16vw] leading-none tracking-[0.12em] md:text-[10rem]">
          BOGATOFF
        </h2>
        <div
          data-engrave-light
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-[#d4af6a]/15 to-transparent"
          style={{ mixBlendMode: 'screen' }}
        />
        <span className="sr-only">BOGATOFF</span>
      </div>

      <FadeUp
        stagger={0.1}
        className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 py-16 sm:grid-cols-2 md:px-12 lg:grid-cols-4"
      >
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center border border-[#d4af6a]/60 font-serif text-lg text-[#d4af6a]">
              B
            </span>
            <span className="font-serif text-lg tracking-[0.25em] text-[#e8d9b5]">
              BOGATOFF
            </span>
          </div>
          <p className="max-w-[220px] text-xs leading-relaxed text-muted-foreground">
            Магазин мужской и женской одежды от классики до smart casual.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-[10px] uppercase tracking-[0.35em] text-[#d4af6a]">
            Контакты
          </h3>
          <ul className="flex flex-col gap-3 text-xs text-muted-foreground">
            <li>
              <a href="tel:+79280930000" className="transition-colors hover:text-foreground">
                +7 (928) 093-00-00
              </a>
            </li>
            <li>
              <a href="https://wa.me/79280962827" className="transition-colors hover:text-foreground">
                wa.me/79280962827
              </a>
            </li>
            <li className="leading-relaxed">
              г. Назрань, пр. Базоркина, 60
              <br />
              (ТЦ Континент, 2 этаж)
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-[10px] uppercase tracking-[0.35em] text-[#d4af6a]">
            Покупателям
          </h3>
          <ul className="flex flex-col gap-3 text-xs text-muted-foreground">
            {['Доставка и оплата', 'Обмен и возврат', 'Таблица размеров', 'Политика конфиденциальности'].map(
              (item) => (
                <li key={item}>
                  <a href="#footer" className="transition-colors hover:text-foreground">
                    {item}
                  </a>
                </li>
              )
            )}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-[10px] uppercase tracking-[0.35em] text-[#d4af6a]">
            Подписывайтесь
          </h3>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Будьте в курсе новинок и специальных предложений.
          </p>
          <form
            className="flex border border-white/15 transition-colors focus-within:border-[#d4af6a]/60"
            onSubmit={(e) => e.preventDefault()}
          >
            <label htmlFor="footer-email" className="sr-only">
              Ваш e-mail
            </label>
            <input
              id="footer-email"
              type="email"
              placeholder="Ваш e-mail"
              className="w-full bg-transparent px-4 py-3 text-xs text-foreground outline-none placeholder:text-muted-foreground/60"
            />
            <button
              type="submit"
              aria-label="Подписаться"
              className="gold-sweep-hover px-4 text-[#d4af6a] transition-colors hover:text-[#f5e3b3]"
            >
              →
            </button>
          </form>
        </div>
      </FadeUp>

      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-[10px] tracking-[0.15em] text-muted-foreground/60 md:flex-row md:px-12">
          <p>© 2026 BOGATOFF. Все права защищены.</p>
          <p>Разработано с любовью к стилю</p>
        </div>
      </div>
    </footer>
  )
}
