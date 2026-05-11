'use client'

import { useState, useEffect } from 'react'
import { useInView } from '@/hooks/useInView'
import { ShieldCheck, ArrowRight, CheckCircle2, X, ArrowUpRight } from 'lucide-react'

const TOPICS = [
  'Order Issue',
  'Shipping Question',
  'Return / Refund',
  'Product Question',
  'TCG Inquiry',
  'General Inquiry',
]

const PARTNERSHIP_TYPES = [
  'Brand / Manufacturer',
  'Distributor',
  'Wholesaler',
  'TCG Supplier',
  'Retail Partner',
  'Licensing Opportunity',
  'Other',
]

type SupportForm = {
  name: string
  email: string
  orderNumber: string
  topic: string
  message: string
}

type WholesaleForm = {
  name: string
  company: string
  email: string
  website: string
  partnershipType: string
  message: string
}

const INPUT_CLASS =
  'w-full px-4 py-3.5 rounded-2xl bg-white/[0.04] border border-white/10 text-white text-sm ' +
  'placeholder:text-white/20 focus:outline-none focus:border-gold-400/60 focus:bg-white/[0.07] ' +
  'transition-all duration-200 hover:border-white/20'

const MODAL_INPUT =
  'w-full px-4 py-3 rounded-xl bg-white/[0.07] border border-white/[0.11] text-white text-sm ' +
  'placeholder:text-white/25 focus:outline-none focus:border-gold-400/55 focus:bg-white/[0.10] ' +
  'transition-all duration-200 hover:border-white/[0.22]'

const MODAL_LABEL = 'block text-[11px] font-semibold uppercase tracking-[0.13em] text-white/50 mb-1.5'

export default function SupplierForm() {
  const { ref, isInView } = useInView()

  // Support form
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState<SupportForm>({
    name: '', email: '', orderNumber: '', topic: '', message: '',
  })

  // Wholesale modal
  const [modalOpen, setModalOpen] = useState(false)
  const [wholesaleSubmitted, setWholesaleSubmitted] = useState(false)
  const [wholesaleLoading, setWholesaleLoading] = useState(false)
  const [wholesale, setWholesale] = useState<WholesaleForm>({
    name: '', company: '', email: '', website: '', partnershipType: '', message: '',
  })

  useEffect(() => {
    document.body.style.overflow = modalOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [modalOpen])

  useEffect(() => {
    const handler = () => setModalOpen(true)
    window.addEventListener('open-wholesale-modal', handler)
    return () => window.removeEventListener('open-wholesale-modal', handler)
  }, [])

  function handleField(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleWholesaleField(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    setWholesale((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1300))
    setSubmitted(true)
    setLoading(false)
  }

  async function handleWholesaleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setWholesaleLoading(true)
    await new Promise((r) => setTimeout(r, 1300))
    setWholesaleSubmitted(true)
    setWholesaleLoading(false)
  }

  function closeModal() {
    setModalOpen(false)
    setWholesaleSubmitted(false)
    setWholesale({ name: '', company: '', email: '', website: '', partnershipType: '', message: '' })
  }

  return (
    <>
      <section id="contact" className="relative pt-28 pb-12 lg:pt-36 lg:pb-16 bg-navy-950 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="w-[900px] h-[500px] rounded-full bg-gold-400/[0.03] blur-3xl" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
          <div
            ref={ref}
            className={`transition-all duration-700 ease-out ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="grid lg:grid-cols-[1fr_1.1fr] gap-16 lg:gap-20 items-start">

              {/* ── LEFT ── */}
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold-400 mb-5 block">
                  Customer Support
                </span>
                <h2 className="text-4xl lg:text-5xl font-black text-white leading-[1.1] mb-5">
                  Need Help With<br />Your Order?
                </h2>
                <p className="text-white/50 text-[15px] leading-relaxed mb-10 max-w-sm">
                  Questions about shipping, returns, products, general inquiries, or your recent purchase?
                  Our support team is here to help and typically responds within 24 hours, or email us at{' '}
                  <a href="mailto:manihamllc@gmail.com" className="text-gold-400 hover:text-gold-300 transition-colors">
                    manihamllc@gmail.com
                  </a>.
                </p>

                <div className="mb-10 border-t border-white/[0.07] pt-8">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/30 mb-2">
                    For Wholesale / Partnership
                  </p>
                  <p className="text-sm text-white/45 leading-relaxed">
                    Looking to work with us as a supplier or brand partner?{' '}
                    <button
                      type="button"
                      onClick={() => setModalOpen(true)}
                      className="inline-flex items-center gap-1 text-gold-400 hover:text-gold-300 font-semibold transition-colors"
                    >
                      Submit a partnership inquiry
                      <ArrowUpRight size={12} />
                    </button>
                  </p>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                  <ShieldCheck size={16} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-white/35 leading-relaxed">
                    Every order is backed by responsive customer support and secure checkout protection.
                  </p>
                </div>
              </div>

              {/* ── RIGHT ── */}
              <div id="contact-form">
                {submitted ? (
                  <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-12 flex flex-col items-start gap-5">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center">
                      <CheckCircle2 size={26} className="text-emerald-400" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-white mb-2">We&apos;ve Got Your Message</h3>
                      <p className="text-white/45 text-sm leading-relaxed">
                        Thanks for reaching out. Our team will get back to you within 24 hours — usually sooner.
                      </p>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="rounded-3xl bg-white/[0.04] border border-white/10 p-8 lg:p-10 space-y-5 shadow-[0_0_60px_rgba(0,0,0,0.4)]"
                  >
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-white/35">Name</label>
                        <input type="text" name="name" required value={form.name} onChange={handleField} placeholder="Your name" className={INPUT_CLASS} />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-white/35">Email</label>
                        <input type="email" name="email" required value={form.email} onChange={handleField} placeholder="you@email.com" className={INPUT_CLASS} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-white/35">
                        Order Number <span className="normal-case tracking-normal font-normal text-white/20 ml-1">(optional)</span>
                      </label>
                      <input type="text" name="orderNumber" value={form.orderNumber} onChange={handleField} placeholder="e.g. #1042" className={INPUT_CLASS} />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-white/35">Topic</label>
                      <select name="topic" required value={form.topic} onChange={handleField} className={`${INPUT_CLASS} appearance-none cursor-pointer`}>
                        <option value="" disabled className="bg-navy-900 text-white/40">What can we help with?</option>
                        {TOPICS.map((t) => <option key={t} value={t} className="bg-navy-900 text-white">{t}</option>)}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-white/35">Message</label>
                      <textarea name="message" required value={form.message} onChange={handleField} rows={5} placeholder="Tell us what's going on and we'll sort it out..." className={`${INPUT_CLASS} resize-none`} />
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2.5 py-4 rounded-2xl bg-gold-400 text-navy-950 font-black text-sm tracking-wide hover:bg-gold-300 active:scale-[0.99] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_4px_24px_rgba(232,192,48,0.18)] hover:shadow-[0_4px_28px_rgba(232,192,48,0.28)]"
                    >
                      {loading ? <div className="w-5 h-5 border-2 border-navy-900/30 border-t-navy-900 rounded-full animate-spin" /> : <>Get Support <ArrowRight size={15} /></>}
                    </button>
                    <p className="text-center text-xs text-white/20 leading-relaxed pt-1">
                      We typically respond within 24 hours, Monday–Saturday.
                    </p>
                  </form>
                )}
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ── WHOLESALE MODAL ── */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6" aria-modal="true" role="dialog">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/75 backdrop-blur-md" onClick={closeModal} />

          {/* Panel */}
          <div className="relative w-full max-w-[520px] max-h-[92vh] overflow-y-auto bg-navy-900 border border-white/[0.1] rounded-3xl shadow-[0_40px_100px_rgba(0,0,0,0.7)] flex flex-col">

            {/* Gold accent line at top */}
            <div className="h-[3px] w-full bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500/30 rounded-t-3xl flex-shrink-0" />

            {/* Close button */}
            <button
              type="button"
              onClick={closeModal}
              className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full bg-white/[0.07] hover:bg-white/[0.13] text-white/40 hover:text-white/80 transition-all duration-150"
              aria-label="Close"
            >
              <X size={14} />
            </button>

            <div className="px-8 pt-8 pb-9 sm:px-10 sm:pt-9 sm:pb-10">
              {wholesaleSubmitted ? (
                <div className="flex flex-col items-start gap-5 py-4">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                    <CheckCircle2 size={24} className="text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white mb-2">Inquiry Received</h3>
                    <p className="text-white/50 text-sm leading-relaxed">
                      Thank you for your interest in partnering with ManiHam. Our team reviews every submission personally and will follow up within 1–2 business days.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="text-sm text-white/35 hover:text-white/65 transition-colors"
                  >
                    Close window
                  </button>
                </div>
              ) : (
                <>
                  {/* Header */}
                  <div className="mb-6">
                    <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold-400 mb-2.5 block">
                      Wholesale &amp; Partnerships
                    </span>
                    <h3 className="text-[22px] font-black text-white leading-tight mb-3">
                      Wholesale &amp; Partnership Requests
                    </h3>
                    <p className="text-white/45 text-[13.5px] leading-relaxed">
                      ManiHam builds long-term partnerships with brands, distributors, suppliers, and marketplace partners across a growing range of consumer product categories.
                      <br className="hidden sm:block" />
                      <span className="block mt-2 text-white/40">
                        Most inquiries receive a response within{' '}
                        <span className="text-white/65 font-medium">1 business day</span>.
                      </span>
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-white/[0.07] mb-6" />

                  {/* Form */}
                  <form onSubmit={handleWholesaleSubmit} className="space-y-4">

                    {/* Row 1: Full Name + Company Name */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className={MODAL_LABEL}>Full Name <span className="text-gold-400/80">*</span></label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={wholesale.name}
                          onChange={handleWholesaleField}
                          placeholder="Your full name"
                          className={MODAL_INPUT}
                        />
                      </div>
                      <div>
                        <label className={MODAL_LABEL}>Company Name <span className="text-gold-400/80">*</span></label>
                        <input
                          type="text"
                          name="company"
                          required
                          value={wholesale.company}
                          onChange={handleWholesaleField}
                          placeholder="Business or brand name"
                          className={MODAL_INPUT}
                        />
                      </div>
                    </div>

                    {/* Row 2: Business Email + Website */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className={MODAL_LABEL}>Business Email <span className="text-gold-400/80">*</span></label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={wholesale.email}
                          onChange={handleWholesaleField}
                          placeholder="you@company.com"
                          className={MODAL_INPUT}
                        />
                      </div>
                      <div>
                        <label className={MODAL_LABEL}>
                          Website{' '}
                          <span className="normal-case tracking-normal font-normal text-white/25 ml-0.5">(optional)</span>
                        </label>
                        <input
                          type="url"
                          name="website"
                          value={wholesale.website}
                          onChange={handleWholesaleField}
                          placeholder="yourcompany.com"
                          className={MODAL_INPUT}
                        />
                      </div>
                    </div>

                    {/* Partnership Type */}
                    <div>
                      <label className={MODAL_LABEL}>Partnership Type <span className="text-gold-400/80">*</span></label>
                      <select
                        name="partnershipType"
                        required
                        value={wholesale.partnershipType}
                        onChange={handleWholesaleField}
                        className={`${MODAL_INPUT} appearance-none cursor-pointer`}
                      >
                        <option value="" disabled className="bg-navy-900 text-white/35">
                          Select partnership type
                        </option>
                        {PARTNERSHIP_TYPES.map((t) => (
                          <option key={t} value={t} className="bg-navy-900 text-white">{t}</option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label className={MODAL_LABEL}>Message <span className="text-gold-400/80">*</span></label>
                      <textarea
                        name="message"
                        required
                        value={wholesale.message}
                        onChange={handleWholesaleField}
                        rows={4}
                        placeholder="Tell us about your company, product catalog, distribution capabilities, minimum order quantities, or partnership goals."
                        className={`${MODAL_INPUT} resize-none`}
                      />
                    </div>

                    {/* Submit */}
                    <div className="pt-1">
                      <button
                        type="submit"
                        disabled={wholesaleLoading}
                        className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl bg-gold-400 text-navy-950 font-black text-sm tracking-wide hover:bg-gold-300 active:scale-[0.99] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_4px_16px_rgba(232,192,48,0.15)] hover:shadow-[0_4px_22px_rgba(232,192,48,0.25)]"
                      >
                        {wholesaleLoading ? (
                          <div className="w-5 h-5 border-2 border-navy-900/30 border-t-navy-900 rounded-full animate-spin" />
                        ) : (
                          <>Submit Inquiry <ArrowRight size={14} /></>
                        )}
                      </button>

                      <p className="text-center text-[11px] text-white/25 mt-3 leading-relaxed">
                        All partnership inquiries are reviewed by our team.
                      </p>
                    </div>

                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
