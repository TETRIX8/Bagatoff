'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Intro({ onComplete }: { onComplete: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const tlRef = useRef<gsap.core.Timeline | null>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.to(root.current, {
          autoAlpha: 0,
          duration: 0.6,
          delay: 0.4,
          onComplete,
        })
        return
      }

      const paths = root.current!.querySelectorAll<SVGPathElement>('.bp-line')
      paths.forEach((p) => {
        const len = p.getTotalLength()
        p.style.strokeDasharray = `${len}`
        p.style.strokeDashoffset = `${len}`
      })

      const tl = gsap.timeline({
        onComplete,
        defaults: { ease: 'power2.inOut' },
      })
      tlRef.current = tl

      tl
        // Blueprint lines draw themselves
        .to('.bp-line', {
          strokeDashoffset: 0,
          duration: 2.2,
          stagger: 0.12,
          ease: 'power1.inOut',
        })
        // Blueprint transforms into fabric
        .to('.bp-fabric', { opacity: 1, duration: 1.4 }, '-=1.0')
        .to(
          '.bp-line',
          { opacity: 0.25, duration: 1.2, stroke: '#f5e3b3' },
          '<'
        )
        .fromTo(
          '.bp-glow',
          { opacity: 0 },
          { opacity: 0.6, duration: 1, yoyo: true, repeat: 1 },
          '<'
        )
        // Logo with metallic sweep
        .fromTo(
          '.intro-logo',
          { opacity: 0, y: 24, letterSpacing: '0.5em' },
          { opacity: 1, y: 0, letterSpacing: '0.28em', duration: 1.2 },
          '-=0.6'
        )
        .fromTo(
          '.intro-sub',
          { opacity: 0 },
          { opacity: 0.6, duration: 0.8 },
          '-=0.4'
        )
        .fromTo(
          '.logo-sweep',
          { xPercent: -150 },
          { xPercent: 400, duration: 1.4, ease: 'power2.inOut' },
          '-=0.8'
        )
        // Stage 1 fades away
        .to('.intro-stage-1', { autoAlpha: 0, duration: 0.9 }, '+=0.5')
        // Boutique doors open — camera walks inside
        .set('.intro-stage-2', { autoAlpha: 1 })
        .addLabel('doors')
        .to(
          '.door-left',
          {
            xPercent: -102,
            rotateY: 50,
            duration: 2.4,
            ease: 'power3.inOut',
            transformOrigin: 'left center',
          },
          'doors'
        )
        .to(
          '.door-right',
          {
            xPercent: 102,
            rotateY: -50,
            duration: 2.4,
            ease: 'power3.inOut',
            transformOrigin: 'right center',
          },
          'doors'
        )
        .to(
          '.door-seam',
          { opacity: 0, duration: 0.6 },
          'doors'
        )
        // Camera moves through the boutique, past the clothing
        .fromTo(
          '.boutique-img',
          { scale: 1.05, filter: 'brightness(0.55)' },
          {
            scale: 2.4,
            filter: 'brightness(1)',
            duration: 4.2,
            ease: 'power2.inOut',
          },
          'doors+=0.4'
        )
        .fromTo(
          '.rack-left',
          { xPercent: 10, scale: 1, autoAlpha: 0 },
          { autoAlpha: 0.85, duration: 0.6 },
          'doors+=1.0'
        )
        .to(
          '.rack-left',
          { xPercent: -180, scale: 1.6, autoAlpha: 0, duration: 2.2, ease: 'power2.in' },
          'doors+=1.5'
        )
        .fromTo(
          '.rack-right',
          { xPercent: -10, scale: 1, autoAlpha: 0 },
          { autoAlpha: 0.85, duration: 0.6 },
          'doors+=1.2'
        )
        .to(
          '.rack-right',
          { xPercent: 180, scale: 1.6, autoAlpha: 0, duration: 2.2, ease: 'power2.in' },
          'doors+=1.7'
        )
        // Smooth transition into the homepage
        .to('.intro-fade', { opacity: 1, duration: 1.0 }, '-=1.2')
        .to(root.current, { autoAlpha: 0, duration: 1.1 }, '-=0.5')
    }, root)

    return () => ctx.revert()
  }, [onComplete])

  const skip = () => {
    tlRef.current?.progress(1)
  }

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[200] bg-[#0a0908]"
      aria-hidden="true"
    >
      {/* ── Stage 1 : blueprint suit ── */}
      <div className="intro-stage-1 absolute inset-0 flex flex-col items-center justify-center gap-10">
        <div className="relative">
          <div className="bp-glow absolute inset-0 opacity-0 blur-3xl bg-[radial-gradient(circle,rgba(212,175,106,0.35),transparent_70%)]" />
          <svg
            viewBox="0 0 400 480"
            className="h-[52vh] max-h-[440px] w-auto"
            fill="none"
          >
            <defs>
              <linearGradient id="fabric" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1c1814" />
                <stop offset="45%" stopColor="#2a241d" />
                <stop offset="55%" stopColor="#332b21" />
                <stop offset="100%" stopColor="#15110d" />
              </linearGradient>
            </defs>
            {/* fabric fill appears under the lines */}
            <path
              className="bp-fabric opacity-0"
              d="M200 62 L146 84 Q122 94 116 122 L100 300 L128 306 L138 180 L142 430 L198 438 L200 300 L202 438 L258 430 L262 180 L272 306 L300 300 L284 122 Q278 94 254 84 Z"
              fill="url(#fabric)"
            />
            {/* jacket outline */}
            <path
              className="bp-line"
              d="M200 62 L146 84 Q122 94 116 122 L100 300 L128 306 L138 180"
              stroke="#d4af6a"
              strokeWidth="1.4"
            />
            <path
              className="bp-line"
              d="M200 62 L254 84 Q278 94 284 122 L300 300 L272 306 L262 180"
              stroke="#d4af6a"
              strokeWidth="1.4"
            />
            <path
              className="bp-line"
              d="M138 150 L142 430 L198 438 L200 300"
              stroke="#d4af6a"
              strokeWidth="1.4"
            />
            <path
              className="bp-line"
              d="M262 150 L258 430 L202 438 L200 300"
              stroke="#d4af6a"
              strokeWidth="1.4"
            />
            {/* lapels */}
            <path
              className="bp-line"
              d="M200 62 L168 96 L200 250 M168 96 L154 132 L182 128"
              stroke="#d4af6a"
              strokeWidth="1.2"
            />
            <path
              className="bp-line"
              d="M200 62 L232 96 L200 250 M232 96 L246 132 L218 128"
              stroke="#d4af6a"
              strokeWidth="1.2"
            />
            {/* buttons */}
            <path
              className="bp-line"
              d="M200 278 a4 4 0 1 0 0.01 0 M200 320 a4 4 0 1 0 0.01 0"
              stroke="#d4af6a"
              strokeWidth="1.2"
            />
            {/* pocket lines */}
            <path
              className="bp-line"
              d="M156 340 L188 344 M212 344 L244 340"
              stroke="#d4af6a"
              strokeWidth="1"
            />
            {/* blueprint measurement guides */}
            <path
              className="bp-line"
              d="M84 62 L84 300 M78 62 L90 62 M78 300 L90 300"
              stroke="#d4af6a"
              strokeWidth="0.6"
              strokeDasharray="4 4"
              opacity="0.5"
            />
            <path
              className="bp-line"
              d="M116 40 L284 40 M116 34 L116 46 M284 34 L284 46"
              stroke="#d4af6a"
              strokeWidth="0.6"
              strokeDasharray="4 4"
              opacity="0.5"
            />
          </svg>
        </div>

        <div className="flex flex-col items-center gap-3">
          <div className="relative overflow-hidden px-6 py-1">
            <span className="intro-logo block font-serif text-4xl md:text-5xl tracking-[0.28em] text-[#e8d9b5] opacity-0">
              BOGATOFF
            </span>
            <span className="logo-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-[#f5e3b3]/50 to-transparent" />
          </div>
          <span className="intro-sub text-[10px] uppercase tracking-[0.5em] text-[#d4af6a] opacity-0">
            Maison de couture
          </span>
        </div>
      </div>

      {/* ── Stage 2 : boutique doors + camera walk-in ── */}
      <div
        className="intro-stage-2 absolute inset-0 opacity-0 invisible"
        style={{ perspective: '1200px' }}
      >
        {/* interior behind the doors */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/boutique-interior.png"
            alt=""
            className="boutique-img h-full w-full object-cover"
          />
          {/* clothing passing by as the camera walks through */}
          <div className="rack-left absolute left-0 top-0 h-full w-[34%] opacity-0">
            <img
              src="/images/category-men.png"
              alt=""
              className="h-full w-full object-cover [filter:brightness(0.5)_blur(2px)]"
            />
          </div>
          <div className="rack-right absolute right-0 top-0 h-full w-[34%] opacity-0">
            <img
              src="/images/category-women.png"
              alt=""
              className="h-full w-full object-cover [filter:brightness(0.5)_blur(2px)]"
            />
          </div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.85)_100%)]" />
        </div>

        {/* doors */}
        <div className="door-left absolute left-0 top-0 h-full w-1/2 bg-gradient-to-r from-[#0c0a08] via-[#171310] to-[#1e1913] shadow-[inset_-30px_0_60px_rgba(0,0,0,0.8)]">
          <div className="absolute right-8 top-1/2 h-24 w-[3px] -translate-y-1/2 rounded-full bg-gradient-to-b from-[#8a6d3b] via-[#d4af6a] to-[#8a6d3b]" />
        </div>
        <div className="door-right absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-[#0c0a08] via-[#171310] to-[#1e1913] shadow-[inset_30px_0_60px_rgba(0,0,0,0.8)]">
          <div className="absolute left-8 top-1/2 h-24 w-[3px] -translate-y-1/2 rounded-full bg-gradient-to-b from-[#8a6d3b] via-[#d4af6a] to-[#8a6d3b]" />
        </div>
        <div className="door-seam absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#d4af6a]/60 to-transparent" />

        <div className="intro-fade pointer-events-none absolute inset-0 bg-[#141210] opacity-0" />
      </div>

      <button
        type="button"
        onClick={skip}
        className="absolute bottom-8 right-8 z-10 text-[10px] uppercase tracking-[0.4em] text-[#d4af6a]/50 transition-colors hover:text-[#d4af6a]"
      >
        Пропустить
      </button>
    </div>
  )
}
