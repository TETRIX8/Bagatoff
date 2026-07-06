'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FadeUp, MaskReveal, SplitText } from './reveal'

gsap.registerPlugin(ScrollTrigger)

const looks = [
  {
    number: '01',
    title: 'Вечерний выход',
    text: 'Идеально скроенный костюм для особых случаев — архитектура силуэта и благородство ткани.',
    image: '/images/lookbook-1.png',
    alt: 'Мужчина в идеально скроенном тёмном костюме',
  },
  {
    number: '02',
    title: 'Дуэт',
    text: 'Вечерние образы для двоих. Глубокий чёрный и тёплый крем — контраст, который работает всегда.',
    image: '/images/lookbook-2.png',
    alt: 'Пара в вечерних образах BOGATOFF',
  },
  {
    number: '03',
    title: 'Материя',
    text: 'Кашемир, лён и хлопок высочайшего качества. Каждая деталь имеет значение.',
    image: '/images/lookbook-3.png',
    alt: 'Кашемировая ткань с биркой BOGATOFF крупным планом',
  },
]

function LookItem({
  look,
  index,
}: {
  look: (typeof looks)[number]
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reversed = index % 2 === 1

  // cinematic camera drift on the image while scrolling
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const img = el.querySelector('[data-look-img]')
    if (!img) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { yPercent: -8, scale: 1.18 },
        {
          yPercent: 8,
          scale: 1.05,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        }
      )
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={ref}
      className={`flex flex-col gap-10 md:items-center md:gap-20 ${
        reversed ? 'md:flex-row-reverse' : 'md:flex-row'
      }`}
    >
      <MaskReveal
        direction={reversed ? 'right' : 'left'}
        className="relative w-full overflow-hidden md:w-3/5"
      >
        <div className="relative aspect-[4/5] overflow-hidden md:aspect-[3/4] lg:aspect-[4/5]">
          <img
            data-look-img
            src={look.image || '/placeholder.svg'}
            alt={look.alt}
            className="absolute inset-0 h-[120%] w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        </div>
      </MaskReveal>

      <div className="flex w-full flex-col gap-6 md:w-2/5">
        <FadeUp>
          <span className="font-serif text-7xl text-[#d4af6a]/25 md:text-8xl">
            {look.number}
          </span>
        </FadeUp>
        <SplitText
          text={look.title.toUpperCase()}
          as="h3"
          className="font-serif text-3xl tracking-[0.1em] text-foreground md:text-4xl"
        />
        <FadeUp delay={0.15}>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground text-pretty">
            {look.text}
          </p>
        </FadeUp>
        <FadeUp delay={0.25}>
          <span className="block h-px w-24 bg-gradient-to-r from-[#d4af6a] to-transparent" />
        </FadeUp>
      </div>
    </div>
  )
}

export default function Lookbook() {
  return (
    <section
      id="lookbook"
      className="relative z-10 bg-[#0d0b09] py-28 md:py-40"
      aria-label="Lookbook"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-24 px-6 md:gap-40 md:px-12">
        <div className="flex flex-col items-center gap-6 text-center">
          <FadeUp>
            <p className="text-[10px] uppercase tracking-[0.45em] text-[#d4af6a]">
              Lookbook
            </p>
          </FadeUp>
          <SplitText
            text="ГОТОВЫЕ ОБРАЗЫ ДЛЯ ЛЮБОГО СЛУЧАЯ"
            className="max-w-3xl font-serif text-4xl leading-tight tracking-[0.06em] text-foreground text-balance md:text-5xl"
          />
          <FadeUp delay={0.2}>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground text-pretty">
              Офис, повседневность, вечерний стиль или особый случай — мы уже
              собрали лучшие сочетания для вас.
            </p>
          </FadeUp>
        </div>

        {looks.map((look, i) => (
          <LookItem key={look.number} look={look} index={i} />
        ))}
      </div>
    </section>
  )
}
