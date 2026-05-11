'use client'

import { useState } from 'react'
import { useInView } from '@/hooks/useInView'
import { Send, CheckCircle2 } from 'lucide-react'

export default function DistributorStrip() {
  const { ref, isInView } = useInView()
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    message: '',
  })

  function handleField(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    // Replace with your actual form endpoint (Resend, Formspree, etc.)
    await new Promise((r) => setTimeout(r, 1200))
    setSubmitted(true)
    setLoading(false)
  }

  return (
    <section id="partners" className="py-24 lg:py-28 bg-navy-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-dot-pattern opacity-60" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gold-500 rounded-full filter blur-[120px] opacity-[0.06] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-700 ease-out ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Left — copy */}
            <div>
              <span className="text-gold-500 font-semibold text-xs tracking-widest uppercase block mb-4">
                For Businesses
              </span>
              <h2 className="text-3xl lg:text-4xl font-black text-white leading-tight mb-5">
                Are You a Retailer or
                <br />Wholesale Distributor?
              </h2>
              <p className="text-white/55 leading-relaxed mb-8 text-sm">
                We partner with retailers and wholesale distributors across all our product
                categories. If you are interested in carrying ManiHam products or establishing
                a wholesale relationship, we would love to hear from you.
              </p>
              <ul className="space-y-3">
                {[
                  'Response within 2 business days',
                  'All product categories welcome',
                  'No commitment required to inquire',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-white/60">
                    <CheckCircle2 size={15} className="text-gold-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right — form */}
            <div>
              {submitted ? (
                <div className="bg-white/8 border border-white/15 rounded-2xl p-10 text-center backdrop-blur-sm">
                  <div className="w-14 h-14 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-5">
                    <CheckCircle2 size={28} className="text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-black text-white mb-2">Inquiry Received</h3>
                  <p className="text-white/50 text-sm leading-relaxed">
                    We will review your message and get back to you within 2 business days.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-white/6 border border-white/12 rounded-2xl p-7 backdrop-blur-sm space-y-4"
                >
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-white/50 uppercase tracking-wide mb-1.5">
                        Your Name <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleField}
                        placeholder="First Last"
                        className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-white text-sm placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500/50 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-white/50 uppercase tracking-wide mb-1.5">
                        Company
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={form.company}
                        onChange={handleField}
                        placeholder="Company LLC"
                        className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-white text-sm placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500/50 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-white/50 uppercase tracking-wide mb-1.5">
                      Email <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleField}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-white text-sm placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500/50 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-white/50 uppercase tracking-wide mb-1.5">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleField}
                      rows={3}
                      placeholder="Tell us about your business and what you are looking for..."
                      className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-white text-sm placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500/50 transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gold-500 text-navy-900 font-bold text-sm hover:bg-gold-400 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
                  >
                    {loading ? (
                      <div className="w-4 h-4 border-2 border-navy-900/30 border-t-navy-900 rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send size={14} />
                        Send Inquiry
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
