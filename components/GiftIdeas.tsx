'use client'

import { useInView } from '@/hooks/useInView'
import { Heart, Gift, Home, Flower2 } from 'lucide-react'

const occasions = [
  {
    icon: Flower2,
    label: "Mother's Day",
    desc: 'A thoughtful, elegant gift she will actually use and love every day.',
  },
  {
    icon: Heart,
    label: "Valentine's Day",
    desc: 'Set the perfect mood for a romantic evening with warm, ambient light.',
  },
  {
    icon: Gift,
    label: 'Christmas',
    desc: 'The gift that brings warmth and fragrance all season long.',
  },
  {
    icon: Home,
    label: 'Housewarming',
    desc: 'Help someone make any new space feel instantly like home.',
  },
]

export default function GiftIdeas() {
  const { ref, isInView } = useInView()

  return (
    <section className="py-24 lg:py-32 bg-navy-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-dot-pattern" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500 rounded-full filter blur-[120px] opacity-[0.07] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-700 ease-out ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Header */}
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="text-gold-500 font-semibold text-xs tracking-widest uppercase block mb-4">
              The Perfect Gift
            </span>
            <h2 className="text-4xl lg:text-5xl font-black text-white leading-tight mb-5">
              For Every Occasion
            </h2>
            <p className="text-white/55 leading-relaxed">
              Beautiful enough to wrap and give. Practical enough to use every day.
            </p>
          </div>

          {/* Occasion cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {occasions.map(({ icon: Icon, label, desc }, i) => (
              <div
                key={label}
                className="group p-7 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-gold-500/30 transition-all duration-300 text-center cursor-default"
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-gold-500/15 border border-gold-500/25 flex items-center justify-center mx-auto mb-5 group-hover:bg-gold-500 group-hover:border-gold-500 transition-all duration-300">
                  <Icon
                    size={20}
                    className="text-gold-400 group-hover:text-navy-900 transition-colors duration-300"
                  />
                </div>
                <h3 className="font-bold text-white mb-2.5">{label}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
