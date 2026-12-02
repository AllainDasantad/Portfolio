'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { ArrowDown } from 'lucide-react'

export function Hero() {
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, window.innerHeight)
        if (imageRef.current) {
          imageRef.current.style.transform = `translate3d(0, ${y * 0.25}px, 0) scale(1.08)`
        }
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-svh items-end overflow-hidden"
    >
      <div ref={imageRef} className="absolute inset-0 scale-[1.08] will-change-transform">
        <Image
          src="/images/hero-city.png"
          alt="A rain-soaked cobblestone street at midnight, lit by gas lamps and amber windows"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-midnight/70 via-midnight/40 to-midnight"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-storm/20 mix-blend-multiply" />

      <div className="relative mx-auto w-full max-w-6xl px-6 pb-20 md:px-10 md:pb-28">
        <p className="hero-fade font-mono text-[11px] uppercase tracking-[0.3em] text-brass">
          Software Engineer · Journal No. 01
        </p>
        <h1
          id="hero-title"
          className="hero-fade mt-6 max-w-3xl font-serif text-5xl font-light leading-[1.05] text-balance text-ivory md:text-7xl lg:text-8xl"
          style={{ animationDelay: '200ms' }}
        >
          Allain Dasantad
        </h1>
        <p
          className="hero-fade mt-6 max-w-xl font-serif text-xl italic leading-relaxed text-pretty text-ivory/80 md:text-2xl"
          style={{ animationDelay: '500ms' }}
        >
          I build quiet, durable software — the kind that keeps the lamps lit long after
          everyone has gone home.
        </p>
        <a
          href="#about"
          className="hero-fade mt-12 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-fog transition-colors hover:text-ivory"
          style={{ animationDelay: '900ms' }}
        >
          <ArrowDown className="size-4" aria-hidden="true" />
          Begin reading
        </a>
      </div>
    </section>
  )
}
