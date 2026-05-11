'use client'

import { useInView } from '@/hooks/useInView'
import { TrendingUp, Shield, Banknote, BarChart2, Repeat, UserCheck } from 'lucide-react'

const features = [
  {
    icon: TrendingUp,
    title: 'Marketplace Expertise',
    description:
      'We understand Amazon, Walmart Marketplace, and emerging channels — how to position products for velocity, ranking, and sustainable sell-through.',
  },
  {
    icon: Shield,
    title: 'Brand Protection First',
    description:
      'We honor MAP policies, authorized reseller standards, and brand presentation guidelines without exception. Your brand reputation matters to us.',
  },
  {
    icon: Banknote,
    title: 'Reliable Wholesale Purchasing',
    description:
      'We pay on time, honor agreed minimums, and operate with the financial reliability that serious distributors demand from long-term partners.',
  },
  {
    icon: BarChart2,
    title: 'Data-Driven Sourcing',
    description:
      'Every category and product decision is informed by sell-through data, market trends, and competitive intelligence — not guesswork.',
  },
  {
    icon: Repeat,
    title: 'Long-Term Reorder Potential',
    description:
      'We build inventory programs and reorder cadences that grow predictably. We are not a one-time buyer; we are a recurring wholesale revenue source.',
  },
  {
    icon: UserCheck,
    title: 'Professional Account Management',
    description:
      'Every supplier relationship receives dedicated communication, prompt responses, and professional handling from day one through every reorder.',
  },
]

export default function WhyUs() {
  const { ref, isInView } = useInView()

  return (
    <section id="why-us" className="pt-12 pb-24 lg:pt-14 lg:pb-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-700 ease-out ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Header */}
          <div className="max-w-2xl mb-16">
            <span className="section-label">Our Advantage</span>
            <h2 className="text-4xl lg:text-5xl font-black text-navy-900 leading-tight mb-5">
              Why Distributors Choose ManiHam
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              We combine marketplace expertise with long-term partnership values. Here is what sets us
              apart from transactional resellers.
            </p>
          </div>

          {/* Feature grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map(({ icon: Icon, title, description }, i) => (
              <div
                key={title}
                className="group p-7 rounded-2xl border border-slate-100 hover:border-navy-900 hover:bg-navy-900 transition-all duration-300 hover:shadow-xl cursor-default"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="w-11 h-11 rounded-xl bg-slate-100 group-hover:bg-gold-500 flex items-center justify-center mb-5 transition-colors duration-300">
                  <Icon
                    size={19}
                    className="text-navy-700 group-hover:text-navy-900 transition-colors duration-300"
                  />
                </div>
                <h3 className="text-base font-bold text-navy-900 group-hover:text-white mb-3 transition-colors duration-300">
                  {title}
                </h3>
                <p className="text-sm text-slate-500 group-hover:text-white/65 leading-relaxed transition-colors duration-300">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
