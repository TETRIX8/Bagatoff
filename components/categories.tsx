'use client'

import { MaskReveal } from './reveal'

const categories = [
  {
    title: 'Мужчинам',
    image: '/images/category-men.png',
    alt: 'Мужская коллекция BOGATOFF',
  },
  {
    title: 'Женщинам',
    image: '/images/category-women.png',
    alt: 'Женская коллекция BOGATOFF',
  },
  {
    title: 'Аксессуары',
    image: '/images/category-accessories.png',
    alt: 'Аксессуары BOGATOFF',
  },
]

export default function Categories() {
  return (
    <section
      id="categories"
      className="relative z-10 bg-[#12100d]"
      aria-label="Категории"
    >
      <div className="grid grid-cols-1 md:grid-cols-3">
        {categories.map((cat, i) => (
          <MaskReveal key={cat.title} direction="up" delay={i * 0.15}>
            <a
              href="#collection"
              className="group relative block h-[70vh] overflow-hidden md:h-[80vh]"
            >
              <div data-mask-inner className="absolute inset-0">
                <img
                  src={cat.image || '/placeholder.svg'}
                  alt={cat.alt}
                  className="h-full w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/20 transition-opacity duration-700 group-hover:opacity-70" />

              {/* golden light sweep on hover */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-[#f5e3b3]/12 to-transparent transition-transform duration-[1.2s] ease-in-out group-hover:translate-x-[400%]" />
              </div>

              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-10">
                <h3 className="font-serif text-3xl tracking-[0.08em] text-white md:text-4xl">
                  {cat.title.toUpperCase()}
                </h3>
                <span className="inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.35em] text-[#d4af6a]">
                  Смотреть
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-500 group-hover:translate-x-2"
                  >
                    →
                  </span>
                </span>
                <span className="h-px w-0 bg-gradient-to-r from-[#d4af6a] to-transparent transition-all duration-700 group-hover:w-2/3" />
              </div>
            </a>
          </MaskReveal>
        ))}
      </div>
    </section>
  )
}
