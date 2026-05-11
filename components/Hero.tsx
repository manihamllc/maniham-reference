'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, ExternalLink, Bell } from 'lucide-react'

const AMAZON_URL =
  'https://www.amazon.com/stores/ManiHam/page/A3DB43A6-E6CE-4C61-8141-312FA13AF9C8?lp_asin=B0F5SPW6NR&ref_=ast_bln'

type SlideAction = {
  label: string
  href: string
  external?: boolean
  variant: 'primary' | 'secondary'
}

const slides = [
  {
    badge: 'Collectibles & TCG',
    badgeCls: 'bg-indigo-500/15 border-indigo-500/30 text-indigo-700',
    line1: 'Authentic.',
    line2: 'In Demand.',
    line2Cls: 'text-gradient-indigo',
    desc: "We're building our Pokémon TCG and collectibles catalog — authenticated sourcing, curated selection, and wholesale-ready inventory. Be first in line when we launch.",
    features: ['Verified Sourcing', 'Specialty Retail', 'Hobby Ready', 'In Demand'],
    dotActiveCls: 'bg-indigo-500',
    featureDotCls: 'bg-indigo-500',
    image: '/tcg-hero.webp',
    imageAlt: 'Pokémon TCG & Collectibles',
    imageFit: 'object-cover scale-[0.88]',
    imageBg: 'bg-indigo-950',
    glowCls: 'bg-indigo-400',
    comingSoon: true,
    actions: [
      { label: 'Get Notified', href: '#partners', variant: 'primary' },
    ] as SlideAction[],
  },
  {
    badge: 'Premium Home Products',
    badgeCls: 'bg-gold-500/15 border-gold-500/30 text-gold-700',
    line1: 'Warmth,',
    line2: 'Refined.',
    line2Cls: 'text-gradient-gold',
    desc: 'The ManiHam Candle Warmer Lamp fills your space with fragrance — elegantly, safely, and without a flame. Designed for every room in your home.',
    features: ['Flame-Free Safe', 'Dimmable Brightness', 'Built-In Timer', 'Home & Office'],
    dotActiveCls: 'bg-gold-500',
    featureDotCls: 'bg-gold-500',
    image: '/product-hero.png',
    imageAlt: 'ManiHam Candle Warmer Lamp',
    imageFit: 'object-cover',
    imageBg: '',
    glowCls: 'bg-gold-400',
    comingSoon: false,
    actions: [
      { label: 'Shop on Amazon', href: AMAZON_URL, external: true, variant: 'primary' },
      { label: 'See Product Details', href: '#product', variant: 'secondary' },
    ] as SlideAction[],
  },
  {
    badge: 'Baby & Kids',
    badgeCls: 'bg-pink-500/15 border-pink-500/30 text-pink-700',
    line1: 'Safe, Gentle,',
    line2: 'Trusted.',
    line2Cls: 'text-gradient-pink',
    desc: "Quality baby and kids products sourced with extra care — curated for parents who won't compromise on safety or value. Active in our catalog and available for wholesale.",
    features: ['Safety-Vetted', 'Age-Appropriate', 'Wholesale Ready', 'Quality Assured'],
    dotActiveCls: 'bg-pink-500',
    featureDotCls: 'bg-pink-500',
    image: '/baby-hero.jpg',
    imageAlt: 'ManiHam Baby & Kids Products',
    imageFit: 'object-cover',
    imageBg: '',
    glowCls: 'bg-pink-400',
    comingSoon: false,
    actions: [
      { label: 'Shop on Amazon', href: AMAZON_URL, external: true, variant: 'primary' },
      { label: 'See Product Details', href: '#product', variant: 'secondary' },
    ] as SlideAction[],
  },
]

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const [visible, setVisible] = useState(true)

  const goTo = useCallback((index: number) => {
    setVisible(false)
    setTimeout(() => {
      setCurrent(index)
      setVisible(true)
    }, 300)
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      goTo((current + 1) % slides.length)
    }, 5500)
    return () => clearTimeout(timer)
  }, [current, goTo])

  const slide = slides[current]
  const fadeCls = `transition-opacity duration-300 ${visible ? 'opacity-100' : 'opacity-0'}`

  return (
    <section className="relative min-h-screen bg-cream-100 flex items-center overflow-hidden">
      {/* Ambient glow */}
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] ${slide.glowCls} rounded-full filter blur-[140px] opacity-[0.12] pointer-events-none transition-all duration-700`} />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-screen py-24 pt-36">

          {/* Left — text */}
          <div className={`order-2 lg:order-1 ${fadeCls}`}>
            <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full ${slide.badgeCls} border text-xs font-bold uppercase tracking-widest mb-8`}>
              {slide.badge}
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-[68px] font-black text-navy-900 leading-[1.05] tracking-tight mb-6">
              {slide.line1}
              <br />
              <span className={slide.line2Cls}>{slide.line2}</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed mb-10 max-w-md">
              {slide.desc}
            </p>

            {/* Coming Soon launch badge — TCG only */}
            {slide.comingSoon && (
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-400/30 text-indigo-600 text-xs font-bold tracking-widest uppercase mb-5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500" />
                </span>
                Launching Soon
              </div>
            )}

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              {slide.actions.map((action) =>
                action.variant === 'primary' ? (
                  action.external ? (
                    <a
                      key={action.label}
                      href={action.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-navy-900 text-white font-bold text-base hover:bg-navy-800 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-[1.02] group"
                    >
                      {action.label}
                      <ArrowRight size={17} className="transition-transform duration-200 group-hover:translate-x-1" />
                    </a>
                  ) : (
                    <Link
                      key={action.label}
                      href={action.href}
                      className={`inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-navy-900 text-white font-bold text-base hover:bg-navy-800 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-[1.02] group ${slide.actions.length === 1 ? 'w-full sm:w-auto sm:px-16' : ''}`}
                    >
                      {slide.comingSoon
                        ? <Bell size={16} className="flex-shrink-0" />
                        : null}
                      {action.label}
                      <ArrowRight size={17} className="transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  )
                ) : (
                  action.external ? (
                    <a
                      key={action.label}
                      href={action.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white text-navy-900 font-semibold text-base border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all duration-200 group"
                    >
                      {action.label}
                      <ExternalLink size={14} className="opacity-50 group-hover:opacity-80 transition-opacity" />
                    </a>
                  ) : (
                    <Link
                      key={action.label}
                      href={action.href}
                      className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white text-navy-900 font-semibold text-base border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all duration-200"
                    >
                      {action.label}
                    </Link>
                  )
                )
              )}
            </div>

            {/* Trust signals */}
            <div className="flex flex-wrap gap-x-6 gap-y-2.5">
              {slide.features.map((f) => (
                <span key={f} className="flex items-center gap-2 text-sm text-slate-500">
                  <span className={`w-1.5 h-1.5 rounded-full ${slide.featureDotCls} flex-shrink-0`} />
                  {f}
                </span>
              ))}
            </div>
          </div>

          {/* Right — product image */}
          <div className={`order-1 lg:order-2 relative flex items-center justify-center ${fadeCls}`}>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className={`w-72 h-72 lg:w-96 lg:h-96 ${slide.glowCls} rounded-full filter blur-[80px] opacity-25 transition-all duration-700`} />
            </div>
            <div className="relative z-10 w-full max-w-lg mx-auto">
              <div className={`relative aspect-square rounded-3xl overflow-hidden shadow-2xl ${slide.imageBg}`}>
                <Image
                  src={slide.image}
                  alt={slide.imageAlt}
                  fill
                  className={slide.imageFit}
                  priority
                />
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Slide dots + scroll cue — centered at bottom */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4 pointer-events-auto">
        <div className="flex items-center gap-3">
          <button
            onClick={() => goTo((current - 1 + slides.length) % slides.length)}
            className="w-7 h-7 rounded-full bg-white/70 hover:bg-white border border-slate-200 hover:border-slate-300 flex items-center justify-center text-slate-500 hover:text-slate-700 shadow-sm transition-all duration-200"
            aria-label="Previous slide"
          >
            <ChevronLeft size={14} />
          </button>

          <div className="flex items-center gap-2">
            {slides.map((s, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === current
                    ? `w-6 h-2 ${s.dotActiveCls}`
                    : 'w-2 h-2 bg-slate-300 hover:bg-slate-400'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => goTo((current + 1) % slides.length)}
            className="w-7 h-7 rounded-full bg-white/70 hover:bg-white border border-slate-200 hover:border-slate-300 flex items-center justify-center text-slate-500 hover:text-slate-700 shadow-sm transition-all duration-200"
            aria-label="Next slide"
          >
            <ChevronRight size={14} />
          </button>
        </div>
        <a
          href="#product"
          className="flex flex-col items-center gap-2 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase">Explore</span>
          <ChevronDown size={18} className="animate-bounce" />
        </a>
      </div>
    </section>
  )
}
