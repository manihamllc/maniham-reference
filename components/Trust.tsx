'use client'

import { useInView } from '@/hooks/useInView'
import { FileText, ClipboardCheck, Lock, CreditCard, AlertCircle, CheckCircle2 } from 'lucide-react'

const trustItems = [
  {
    icon: FileText,
    title: 'Registered US Business Entity',
    description:
      'ManiHam operates as a formally registered US business entity. Full documentation is available upon request for any onboarding process.',
  },
  {
    icon: ClipboardCheck,
    title: 'Resale Certificate Ready',
    description:
      'We maintain current resale certificates and comply with all applicable state sales tax requirements for wholesale transactions.',
  },
  {
    icon: Lock,
    title: 'MAP Policy Compliance',
    description:
      'We strictly adhere to manufacturer advertised pricing policies. Brand integrity and authorized pricing is non-negotiable — always.',
  },
  {
    icon: CreditCard,
    title: 'Reliable Payment Terms',
    description:
      'We honor agreed payment terms consistently. No surprises, no delays — just professional, predictable wholesale transactions every time.',
  },
  {
    icon: AlertCircle,
    title: 'Platform Policy Compliance',
    description:
      'All marketplace operations comply with Amazon, Walmart, and other platform policies for sustainable, long-term account health.',
  },
  {
    icon: CheckCircle2,
    title: 'Professional Sourcing Process',
    description:
      'Structured vendor onboarding, full documentation review, and sourcing standards that meet enterprise distribution requirements.',
  },
]

export default function Trust() {
  const { ref, isInView } = useInView()

  return (
    <section className="py-24 lg:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-700 ease-out ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="section-label">Credibility &amp; Compliance</span>
            <h2 className="text-4xl lg:text-5xl font-black text-navy-900 leading-tight mb-5">
              Built on Trust.
              <br />
              Operated with Integrity.
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Every aspect of our business is structured for the requirements serious
              distributors have. Here is what you can count on.
            </p>
          </div>

          {/* Trust cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {trustItems.map(({ icon: Icon, title, description }, i) => (
              <div
                key={title}
                className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all duration-300 flex gap-4"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-navy-900 flex items-center justify-center">
                  <Icon size={17} className="text-gold-400" />
                </div>
                <div>
                  <h3 className="font-bold text-navy-900 mb-2 text-sm leading-snug">{title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Quote block */}
          <div className="mt-12 p-8 lg:p-10 rounded-2xl bg-navy-900 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 text-center max-w-3xl mx-auto">
              <div className="text-gold-500/40 text-6xl font-serif leading-none mb-4 select-none">&ldquo;</div>
              <p className="text-white text-lg font-medium leading-relaxed mb-6">
                We would rather lose a sale than compromise a brand relationship.
                Every partnership we form is built to last, and every order we place
                reflects the standards we hold ourselves to.
              </p>
              <div className="flex items-center justify-center gap-3">
                <div className="w-8 h-px bg-gold-500/40" />
                <span className="text-gold-500 font-semibold text-sm">ManiHam Sourcing Team</span>
                <div className="w-8 h-px bg-gold-500/40" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
