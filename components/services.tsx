'use client'

import { FadeUp } from './reveal'

const services = [
  {
    title: 'Курьерская доставка',
    text: 'По Назрани и всей России',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
        <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7zM7 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM17 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z" />
      </svg>
    ),
  },
  {
    title: 'Быстрая связь',
    text: 'Ответим в течение 5 минут',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
        <path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5z" />
        <circle cx="9" cy="12" r="0.5" fill="currentColor" />
        <circle cx="13" cy="12" r="0.5" fill="currentColor" />
        <circle cx="17" cy="12" r="0.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: 'Премиум упаковка',
    text: 'Бесплатная фирменная упаковка',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
        <path d="M3 8l9-4 9 4-9 4-9-4zM3 8v8l9 4 9-4V8M12 12v8" />
      </svg>
    ),
  },
  {
    title: 'Подшив брюк',
    text: 'Индивидуальная длина под ваш рост',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
        <path d="M4 20L20 4M8 4h12v12" strokeDasharray="2 3" />
        <path d="M4 20l4-1-3-3z" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
]

export default function Services() {
  return (
    <section className="relative z-10 border-y border-[#d4af6a]/10 bg-[#0d0b09] py-16">
      <FadeUp
        stagger={0.12}
        className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 sm:grid-cols-2 md:px-12 lg:grid-cols-4"
      >
        {services.map((s) => (
          <div key={s.title} className="group flex items-start gap-5">
            <span className="text-[#d4af6a] transition-transform duration-500 group-hover:scale-110">
              {s.icon}
            </span>
            <div className="flex flex-col gap-2">
              <h3 className="text-[11px] uppercase tracking-[0.3em] text-foreground">
                {s.title}
              </h3>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {s.text}
              </p>
            </div>
          </div>
        ))}
      </FadeUp>
    </section>
  )
}
