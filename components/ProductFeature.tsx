'use client'

import Image from 'next/image'
import { useInView } from '@/hooks/useInView'
import { SlidersHorizontal, Timer, MoveVertical, Sparkles, TreePine, ShieldCheck, ExternalLink } from 'lucide-react'

const AMAZON_URL =
  'https://www.amazon.com/stores/ManiHam/page/A3DB43A6-E6CE-4C61-8141-312FA13AF9C8?lp_asin=B0F5SPW6NR&ref_=ast_bln'

const features = [
  {
    icon: SlidersHorizontal,
    title: 'Dimmable Brightness',
    desc: '4 levels from 10%–100% via a smooth knob dimmer. The brighter the light, the bolder the scent.',
  },
  {
    icon: Timer,
    title: 'Built-In Timer',
    desc: 'Set an auto shut-off timer so you never have to worry about leaving it on.',
  },
  {
    icon: MoveVertical,
    title: 'Adjustable Height',
    desc: 'Telescoping arm accommodates jar candles of virtually any size.',
  },
  {
    icon: Sparkles,
    title: 'Crystal Glass Shade',
    desc: 'Ribbed glass shade casts a warm, ambient glow that doubles as accent lighting.',
  },
  {
    icon: TreePine,
    title: 'Natural Wood Base',
    desc: 'Solid beech wood base with a premium finish that suits any interior.',
  },
  {
    icon: ShieldCheck,
    title: 'Flame-Free & Safe',
    desc: 'No open flame means no fire risk, no soot, and no burned wicks — just pure fragrance.',
  },
]

export default function ProductFeature() {
  const { ref, isInView } = useInView()

  return (
    <section id="product" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-700 ease-out ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Section label + sold out badge */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
            <span className="section-label mb-0">Featured Product</span>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-600 text-xs font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
              Currently Sold Out — Restocking Soon
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Left — image stack */}
            <div className="space-y-4">
              <div className="relative">
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-72 h-72 bg-gold-400 rounded-full filter blur-[80px] opacity-20" />
                </div>
                <Image
                  src="/product-lifestyle.png"
                  alt="ManiHam Candle Warmer Lamp"
                  width={640}
                  height={640}
                  className="relative z-10 w-full h-auto rounded-2xl shadow-xl"
                />
              </div>
              <div className="relative overflow-hidden rounded-2xl">
                <Image
                  src="/product-dimmer.png"
                  alt="Dimmable brightness settings — 10%, 30%, 70%, 100%"
                  width={640}
                  height={480}
                  className="w-full h-auto rounded-2xl shadow-md"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent rounded-2xl" />
                <p className="absolute bottom-4 left-5 text-white text-sm font-semibold">
                  4 brightness levels — 10% to 100%
                </p>
              </div>
            </div>

            {/* Right — details */}
            <div>
              <h2 className="text-4xl lg:text-5xl font-black text-navy-900 leading-tight mb-4">
                ManiHam Candle
                <br />Warmer Lamp
              </h2>
              <p className="text-slate-600 leading-relaxed mb-8">
                A flame-free way to fill your home with your favorite fragrance. The ManiHam
                Candle Warmer Lamp gently heats wax from above, releasing full scent without
                burning the wick — so your candle lasts longer and your space stays safe.
                Elegant brass hardware and a natural wood base make it as beautiful as it is
                functional.
              </p>

              {/* Features grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                {features.map(({ icon: Icon, title, desc }) => (
                  <div
                    key={title}
                    className="p-4 rounded-xl border border-slate-100 bg-cream-50 hover:bg-white hover:border-slate-200 hover:shadow-sm transition-all duration-200"
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="w-7 h-7 rounded-lg bg-navy-900 flex items-center justify-center flex-shrink-0">
                        <Icon size={13} className="text-gold-400" />
                      </div>
                      <h3 className="font-bold text-navy-900 text-sm">{title}</h3>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-4 items-start">
                <a
                  href={AMAZON_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-navy-900 text-white font-bold text-sm hover:bg-navy-800 transition-all duration-200 shadow-md hover:shadow-lg hover:scale-[1.02] group"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#FF9900] flex-shrink-0" xmlns="http://www.w3.org/2000/svg">
                    <path d="M13.958 10.09c0 1.232.029 2.256-.591 3.351-.502.891-1.301 1.438-2.186 1.438-1.214 0-1.922-.924-1.922-2.292 0-2.692 2.415-3.182 4.7-3.182v.685zm3.186 7.705c-.209.189-.512.201-.745.074-1.047-.87-1.234-1.274-1.803-2.103-1.726 1.759-2.948 2.285-5.187 2.285-2.649 0-4.711-1.636-4.711-4.912 0-2.557 1.387-4.296 3.361-5.148 1.711-.754 4.1-.889 5.927-1.097v-.41c0-.753.06-1.642-.384-2.294-.384-.581-1.128-.822-1.784-.822-1.211 0-2.291.622-2.554 1.91-.054.285-.264.566-.549.579l-3.075-.333c-.259-.056-.545-.267-.471-.663C6.944 1.786 9.907.5 12.579.5c1.39 0 3.207.37 4.305 1.424 1.391 1.299 1.258 3.031 1.258 4.915v4.451c0 1.338.556 1.926 1.079 2.649.185.258.225.566-.007.756l-2.07 1.1h.001zm3.501 2.572c-2.614 1.934-6.409 2.965-9.676 2.965-4.578 0-8.708-1.692-11.832-4.507-.245-.222-.027-.525.268-.353 3.371 1.96 7.537 3.141 11.843 3.141 2.904 0 6.097-.602 9.031-1.852.444-.187.814.292.366.606z"/>
                  </svg>
                  View on Amazon
                  <ExternalLink size={13} className="opacity-60 group-hover:opacity-100 transition-opacity" />
                </a>
                <p className="text-xs text-slate-400 self-center leading-relaxed max-w-[200px]">
                  Follow our store on Amazon to be notified when stock returns.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
