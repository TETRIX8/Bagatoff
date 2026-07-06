'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const links = [
  { label: 'Мужчинам', href: '#categories' },
  { label: 'Женщинам', href: '#categories' },
  { label: 'Аксессуары', href: '#categories' },
  { label: 'Lookbook', href: '#lookbook' },
  { label: 'Акции', href: '#collection' },
  { label: 'О нас', href: '#footer' },
]

export default function Navbar({ started }: { started: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!started || !ref.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.nav-item',
        { y: -24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.06,
          ease: 'power3.out',
          delay: 0.6,
        }
      )
    }, ref)
    return () => ctx.revert()
  }, [started])

  return (
    <header
      ref={ref}
      className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-black/70 to-transparent"
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-12"
        aria-label="Главная навигация"
      >
        <a href="#top" className="nav-item flex items-center gap-3 opacity-0">
          <span className="flex h-9 w-9 items-center justify-center border border-[#d4af6a]/60 font-serif text-lg text-[#d4af6a]">
            B
          </span>
          <span className="font-serif text-lg tracking-[0.25em] text-[#e8d9b5]">
            BOGATOFF
          </span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <li key={link.label} className="nav-item opacity-0">
              <a
                href={link.href}
                className="nav-link text-[11px] uppercase tracking-[0.25em] text-foreground/80 transition-colors duration-300 hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-item flex items-center gap-6 opacity-0">
          <button
            type="button"
            aria-label="Поиск"
            className="hidden text-foreground/70 transition-colors hover:text-[#d4af6a] md:block"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4-4" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Корзина, 1 товар"
            className="relative text-foreground/70 transition-colors hover:text-[#d4af6a]"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              <path d="M6 7h12l-1 13H7L6 7zM9 7a3 3 0 0 1 6 0" />
            </svg>
            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#d4af6a] text-[9px] font-semibold text-black">
              1
            </span>
          </button>
          <button
            type="button"
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex flex-col gap-1.5 text-foreground/80 lg:hidden"
          >
            <span
              className={`block h-px w-6 bg-current transition-transform duration-500 ${open ? 'translate-y-[3.5px] rotate-45' : ''}`}
            />
            <span
              className={`block h-px w-6 bg-current transition-transform duration-500 ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`}
            />
          </button>
        </div>
      </nav>

      {/* mobile menu with mask animation */}
      <div
        className={`overflow-hidden bg-black/95 backdrop-blur-md transition-[max-height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          open ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <ul className="flex flex-col gap-1 px-8 py-6">
          {links.map((link, i) => (
            <li
              key={link.label}
              className="overflow-hidden"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block py-3 text-sm uppercase tracking-[0.3em] text-foreground/80 transition-all duration-500 hover:text-[#d4af6a] ${
                  open ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
