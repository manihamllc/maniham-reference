'use client'

import { useInView } from '@/hooks/useInView'

const steps = [
  {
    number: '01',
    title: 'Establish Partnership',
    description:
      'We reach out or you contact us. We review your catalog, agree on terms, confirm compliance requirements, and onboard as an authorized buyer.',
    detail:
      'Signed agreements, resale documentation, and clear terms on both sides before any order is placed.',
  },
  {
    number: '02',
    title: 'Launch & Validate',
    description:
      'We place initial orders, run marketplace validation, and confirm sell-through velocity before scaling the relationship.',
    detail:
      'Data-driven from the start — we measure what works and refine before committing to volume.',
  },
  {
    number: '03',
    title: 'Scale Repeat Orders',
    description:
      'Once validated, we build predictable reorder cadences that grow your distribution and provide reliable wholesale revenue.',
    detail:
      'Long-term programs, seasonal planning, and proactive inventory communication on every cycle.',
  },
]

export default function HowWeWork() {
  const { ref, isInView } = useInView()

  return (
    <section id="how-we-work" className="py-24 lg:py-32 bg-navy-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-dot-pattern" />
      <div className="absolute inset-0 bg-gradient-to-br from-navy-950/60 via-transparent to-navy-800/30 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-700 ease-out ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-gold-500 font-semibold text-xs tracking-widest uppercase mb-4 block">
              Our Process
            </span>
            <h2 className="text-4xl lg:text-5xl font-black text-white leading-tight mb-5">
              How We Work With Suppliers
            </h2>
            <p className="text-lg text-white/55 leading-relaxed">
              A clear, professional process that respects your brand and builds a foundation
              for long-term distribution growth.
            </p>
          </div>

          {/* Steps */}
          <div className="grid md:grid-cols-3 gap-6">
            {steps.map(({ number, title, description, detail }, i) => (
              <div
                key={number}
                className="group relative bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:border-gold-500/25 transition-all duration-300"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {/* Step number */}
                <div className="text-[72px] font-black text-gold-500/15 group-hover:text-gold-500/30 leading-none mb-4 transition-colors duration-300 select-none">
                  {number}
                </div>

                <h3 className="text-xl font-bold text-white mb-4">{title}</h3>
                <p className="text-white/60 leading-relaxed mb-5 text-sm">{description}</p>

                <div className="pt-5 border-t border-white/10">
                  <p className="text-xs text-white/35 leading-relaxed italic">{detail}</p>
                </div>

                {/* Connector dot for larger screens */}
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-px bg-white/10 z-10" />
                )}
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-14 text-center">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('open-wholesale-modal'))}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gold-500 text-navy-900 font-bold text-sm hover:bg-gold-400 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-[1.02]"
            >
              Start the Conversation
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
