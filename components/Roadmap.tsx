'use client'

import { useInView } from '@/hooks/useInView'

export default function Roadmap() {
  const { ref, isInView } = useInView()

  return (
    <section id="roadmap" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-700 ease-out ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Footnote */}
          <p className="text-center text-slate-400 text-xs mt-10">
            Timelines are targets, not guarantees. We update this roadmap as our business evolves.
          </p>
        </div>
      </div>
    </section>
  )
}
