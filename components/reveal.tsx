'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/** Mask reveal — content slides out from behind an invisible panel. */
export function MaskReveal({
  children,
  className = '',
  direction = 'up',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  direction?: 'up' | 'left' | 'right'
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const clipFrom =
      direction === 'up'
        ? 'inset(100% 0% 0% 0%)'
        : direction === 'left'
          ? 'inset(0% 100% 0% 0%)'
          : 'inset(0% 0% 0% 100%)'

    const inner = el.querySelector<HTMLElement>('[data-mask-inner]')
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { clipPath: clipFrom },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.5,
          delay,
          ease: 'power4.inOut',
          scrollTrigger: { trigger: el, start: 'top 82%' },
        }
      )
      if (inner) {
        gsap.fromTo(
          inner,
          { scale: 1.25 },
          {
            scale: 1,
            duration: 1.8,
            delay,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 82%' },
          }
        )
      }
    }, el)
    return () => ctx.revert()
  }, [direction, delay])

  return (
    <div ref={ref} className={className} style={{ willChange: 'clip-path' }}>
      {children}
    </div>
  )
}

/** Fades and rises content on scroll. */
export function FadeUp({
  children,
  className = '',
  delay = 0,
  stagger = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
  stagger?: number
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const targets = stagger > 0 ? Array.from(el.children) : el
    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          delay,
          stagger,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        }
      )
    }, el)
    return () => ctx.revert()
  }, [delay, stagger])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

/** Animates a heading letter by letter on scroll. */
export function SplitText({
  text,
  className = '',
  as: Tag = 'h2',
}: {
  text: string
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'p'
}) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('.st-char'),
        { opacity: 0, y: '0.6em', rotateX: -60 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.8,
          stagger: 0.025,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        }
      )
    }, el)
    return () => ctx.revert()
  }, [text])

  return (
    <Tag
      // @ts-expect-error — polymorphic ref
      ref={ref}
      className={className}
      aria-label={text}
      style={{ perspective: '600px' }}
    >
      {text.split('').map((char, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="st-char inline-block"
          style={{ whiteSpace: char === ' ' ? 'pre' : undefined }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </Tag>
  )
}
