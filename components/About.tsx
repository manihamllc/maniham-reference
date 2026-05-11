'use client'

import { useInView } from '@/hooks/useInView'
import { Gem, LayoutDashboard, Leaf } from 'lucide-react'

const values = [
  {
    icon: Gem,
    title: 'Premium Quality',
    body: 'Every ManiHam product is carefully sourced and tested — built with materials that look great and last.',
  },
  {
    icon: LayoutDashboard,
    title: 'Designed for Real Life',
    body: 'Functional enough for daily use, beautiful enough to leave out on display. No compromise.',
  },
  {
    icon: Leaf,
    title: 'Thoughtfully Curated',
    body: 'We only bring products to market when we believe in them. Quality over quantity, always.',
  },
]

export default function About() {
  const { ref, isInView } = useInView()

  return (
    <section id="about" className="py-24 lg:py-32 bg-cream-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-700 ease-out ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="section-label">The ManiHam Standard</span>
            <h2 className="text-4xl lg:text-5xl font-black text-navy-900 leading-tight">
              Quality You Can Feel
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {values.map(({ icon: Icon, title, body }, i) => (
              <div
                key={title}
                className="group p-8 bg-white rounded-2xl border border-amber-100/60 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center cursor-default"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="w-12 h-12 bg-navy-900 group-hover:bg-gold-500 rounded-xl flex items-center justify-center mx-auto mb-5 transition-colors duration-300">
                  <Icon
                    size={20}
                    className="text-gold-400 group-hover:text-navy-900 transition-colors duration-300"
                  />
                </div>
                <h3 className="font-bold text-navy-900 mb-3">{title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
