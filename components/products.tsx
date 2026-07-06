'use client'

import { useRef, useState } from 'react'
import gsap from 'gsap'
import { FadeUp, SplitText } from './reveal'

const products = [
  {
    name: 'Рубашка льняная',
    price: '12 900 ₽',
    image: '/images/product-shirt.png',
    hover: '/images/hero-model.png',
  },
  {
    name: 'Пиджак льняной',
    price: '24 900 ₽',
    image: '/images/product-blazer.png',
    hover: '/images/lookbook-1.png',
  },
  {
    name: 'Поло из хлопка',
    price: '7 900 ₽',
    image: '/images/product-polo.png',
    hover: '/images/lookbook-2.png',
  },
  {
    name: 'Лоферы кожаные',
    price: '17 900 ₽',
    image: '/images/product-loafers.png',
    hover: '/images/category-accessories.png',
  },
]

function ProductCard({
  product,
}: {
  product: (typeof products)[number]
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const glareRef = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)

  const onMove = (e: React.MouseEvent) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    gsap.to(card, {
      rotateY: (px - 0.5) * 14,
      rotateX: (0.5 - py) * 12,
      duration: 0.6,
      ease: 'power2.out',
      transformPerspective: 900,
    })
    if (glareRef.current) {
      gsap.to(glareRef.current, {
        opacity: 1,
        background: `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(245,227,179,0.18), transparent 55%)`,
        duration: 0.3,
      })
    }
  }

  const onLeave = () => {
    setHovered(false)
    const card = cardRef.current
    if (!card) return
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 1,
      ease: 'elastic.out(1, 0.5)',
    })
    if (glareRef.current) {
      gsap.to(glareRef.current, { opacity: 0, duration: 0.5 })
    }
  }

  return (
    <div style={{ perspective: '1100px' }}>
      <div
        ref={cardRef}
        onMouseMove={onMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={onLeave}
        className="group relative will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="relative aspect-[3/4] overflow-hidden bg-[#1a1712]">
          <img
            src={product.image || '/placeholder.svg'}
            alt={product.name}
            className={`h-full w-full object-cover transition-all duration-[1.4s] ease-out ${
              hovered ? 'scale-110 opacity-0' : 'scale-100 opacity-100'
            }`}
          />
          <img
            src={product.hover || '/placeholder.svg'}
            alt=""
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1.4s] ease-out ${
              hovered ? 'scale-105 opacity-100' : 'scale-115 opacity-0'
            }`}
          />
          {/* light reflection following the mouse */}
          <div
            ref={glareRef}
            className="pointer-events-none absolute inset-0 opacity-0"
          />
          {/* thin gold frame appears */}
          <div className="pointer-events-none absolute inset-3 border border-[#d4af6a]/0 transition-all duration-700 group-hover:border-[#d4af6a]/40" />
        </div>

        <div
          className="mt-5 flex items-start justify-between gap-4"
          style={{ transform: 'translateZ(30px)' }}
        >
          <h3 className="text-sm tracking-[0.08em] text-foreground/90">
            {product.name}
          </h3>
          <p className="whitespace-nowrap font-serif text-base text-[#d4af6a]">
            {product.price}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function Products() {
  return (
    <section
      id="collection"
      className="relative z-10 bg-[#12100d] py-28 md:py-36"
      aria-label="Новая коллекция"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_2.6fr]">
          <div className="flex flex-col justify-center gap-6">
            <FadeUp>
              <p className="text-[10px] uppercase tracking-[0.45em] text-[#d4af6a]">
                Новая коллекция
              </p>
            </FadeUp>
            <SplitText
              text="ЛЕТО 2026"
              className="font-serif text-5xl tracking-[0.06em] text-foreground md:text-6xl"
            />
            <FadeUp delay={0.2}>
              <p className="max-w-xs text-sm leading-relaxed text-muted-foreground text-pretty">
                Лёгкие ткани, безупречный крой и внимание к деталям. Коллекция
                создана для уверенности в каждом движении.
              </p>
            </FadeUp>
            <FadeUp delay={0.3}>
              <a
                href="#lookbook"
                className="group inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.35em] text-[#d4af6a]"
              >
                Смотреть все
                <span
                  aria-hidden="true"
                  className="transition-transform duration-500 group-hover:translate-x-2"
                >
                  →
                </span>
              </a>
            </FadeUp>
          </div>

          <FadeUp
            stagger={0.12}
            className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6"
          >
            {products.map((p) => (
              <ProductCard key={p.name} product={p} />
            ))}
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
