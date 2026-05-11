'use client'

import { useInView } from '@/hooks/useInView'
import { Baby, Star, Home, ExternalLink } from 'lucide-react'

const AMAZON_URL =
  'https://www.amazon.com/stores/ManiHam/page/A3DB43A6-E6CE-4C61-8141-312FA13AF9C8?lp_asin=B0F5SPW6NR&ref_=ast_bln'

type CategoryStatus = 'core' | 'active' | 'expanding'

const categories: {
  icon: typeof Home
  name: string
  desc: string
  iconBg: string
  gradient: string
  border: string
  status: CategoryStatus
}[] = [
  {
    icon: Home,
    name: 'Home Essentials',
    desc: 'An established distribution category — everyday household products sourced in volume for wholesale and retail channel partners.',
    iconBg: 'bg-indigo-500',
    gradient: 'from-indigo-50 to-blue-50/60',
    border: 'border-indigo-100',
    status: 'core',
  },
  {
    icon: Baby,
    name: 'Baby & Kids',
    desc: 'A trusted category in our active catalog — safety-compliant, quality-vetted products for infant and children\'s retail.',
    iconBg: 'bg-pink-500',
    gradient: 'from-pink-50 to-rose-50/60',
    border: 'border-pink-100',
    status: 'active',
  },
  {
    icon: Star,
    name: 'Collectibles & TCG',
    desc: 'Selectively entering the collectibles market with authenticated Pokémon TCG and premium collectibles for specialty retail.',
    iconBg: 'bg-amber-500',
    gradient: 'from-amber-50 to-yellow-50/60',
    border: 'border-amber-100',
    status: 'expanding',
  },
]

const STATUS_CONFIG: Record<CategoryStatus, { label: string; classes: string }> = {
  core: {
    label: 'Core Category',
    classes: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  active: {
    label: 'Active Category',
    classes: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  expanding: {
    label: 'Launching Soon',
    classes: 'bg-amber-50 text-amber-700 border-amber-200',
  },
}

export default function Categories() {
  const { ref, isInView } = useInView()

  return (
    <section id="categories" className="pt-24 pb-12 lg:pt-32 lg:pb-14 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-700 ease-out ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Header */}
          <div className="grid lg:grid-cols-2 gap-10 items-center mb-14">
            <div>
              <span className="section-label">Product Portfolio</span>
              <h2 className="text-4xl lg:text-5xl font-black text-navy-900 leading-tight">
                Established Categories.
                <br />Strategic Expansion.
              </h2>
            </div>
            <p className="text-slate-500 leading-relaxed">
              ManiHam operates across proven consumer categories with active sourcing
              relationships and growing wholesale volume. We expand selectively —
              entering new verticals with the same rigor we apply to our core business.
            </p>
          </div>

          {/* Cards */}
          <div className="grid sm:grid-cols-3 gap-5 mb-10">
            {categories.map(({ icon: Icon, name, desc, iconBg, gradient, border, status }, i) => {
              const { label, classes } = STATUS_CONFIG[status]
              return (
                <div
                  key={name}
                  className={`relative rounded-2xl bg-gradient-to-br ${gradient} border ${border} p-7 hover:shadow-lg hover:-translate-y-1 transition-all duration-300`}
                  style={{ transitionDelay: `${i * 70}ms` }}
                >
                  <div className="absolute top-5 right-5">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${classes}`}>
                      {label}
                    </span>
                  </div>
                  <div className={`w-10 h-10 ${iconBg} rounded-xl flex items-center justify-center mb-5 shadow-sm`}>
                    <Icon size={18} className="text-white" />
                  </div>
                  <h3 className="font-bold text-navy-900 mb-2">{name}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
                </div>
              )
            })}
          </div>

          {/* Amazon storefront CTA */}
          <div className="flex justify-center">
            <a
              href={AMAZON_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-sm font-semibold hover:border-slate-300 hover:shadow-md transition-all duration-200 group"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#FF9900] flex-shrink-0" xmlns="http://www.w3.org/2000/svg">
                <path d="M13.958 10.09c0 1.232.029 2.256-.591 3.351-.502.891-1.301 1.438-2.186 1.438-1.214 0-1.922-.924-1.922-2.292 0-2.692 2.415-3.182 4.7-3.182v.685zm3.186 7.705c-.209.189-.512.201-.745.074-1.047-.87-1.234-1.274-1.803-2.103-1.726 1.759-2.948 2.285-5.187 2.285-2.649 0-4.711-1.636-4.711-4.912 0-2.557 1.387-4.296 3.361-5.148 1.711-.754 4.1-.889 5.927-1.097v-.41c0-.753.06-1.642-.384-2.294-.384-.581-1.128-.822-1.784-.822-1.211 0-2.291.622-2.554 1.91-.054.285-.264.566-.549.579l-3.075-.333c-.259-.056-.545-.267-.471-.663C6.944 1.786 9.907.5 12.579.5c1.39 0 3.207.37 4.305 1.424 1.391 1.299 1.258 3.031 1.258 4.915v4.451c0 1.338.556 1.926 1.079 2.649.185.258.225.566-.007.756l-2.07 1.1h.001zm3.501 2.572c-2.614 1.934-6.409 2.965-9.676 2.965-4.578 0-8.708-1.692-11.832-4.507-.245-.222-.027-.525.268-.353 3.371 1.96 7.537 3.141 11.843 3.141 2.904 0 6.097-.602 9.031-1.852.444-.187.814.292.366.606z"/>
              </svg>
              Browse Our Active Amazon Storefront
              <ExternalLink size={13} className="opacity-50 group-hover:opacity-80 transition-opacity" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
