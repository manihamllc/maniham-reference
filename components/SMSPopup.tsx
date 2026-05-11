'use client'

import { useState, useEffect } from 'react'
import { X, ArrowRight, CheckCircle2, Zap } from 'lucide-react'

const STORAGE_KEY = 'mh-sms-v2-dismissed'

export default function SMSPopup() {
  const [visible, setVisible] = useState(false)
  const [animate, setAnimate] = useState(false)

  // Trigger entrance animation whenever popup becomes visible
  useEffect(() => {
    if (!visible) return
    requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)))
  }, [visible])
  const [minimized, setMinimized] = useState(false)
  const [tabAnimate, setTabAnimate] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [phone, setPhone] = useState('')
  const [firstName, setFirstName] = useState('')

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY)) return

    const timer = setTimeout(() => {
      setVisible(true)
    }, 2500)

    return () => clearTimeout(timer)
  }, [])

  // X button — minimizes to side tab, no localStorage write
  function minimize() {
    setAnimate(false)
    setTimeout(() => {
      setVisible(false)
      setMinimized(true)
      requestAnimationFrame(() => requestAnimationFrame(() => setTabAnimate(true)))
    }, 320)
  }

  // "No thanks" — permanent full dismiss
  function fullDismiss() {
    setAnimate(false)
    setTimeout(() => {
      setVisible(false)
      setMinimized(false)
      localStorage.setItem(STORAGE_KEY, '1')
    }, 320)
  }

  // Tab clicked — reopen popup
  function reopen() {
    setTabAnimate(false)
    setTimeout(() => {
      setMinimized(false)
      setVisible(true)
      requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)))
    }, 200)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1200))
    setSubmitted(true)
    setLoading(false)
    localStorage.setItem(STORAGE_KEY, '1')
  }

  if (!visible && !minimized) return null

  return (
    <>
      {/* ── POPUP ── */}
      {visible && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6">

          {/* Backdrop */}
          <div
            className={`absolute inset-0 bg-black/65 backdrop-blur-sm transition-opacity duration-300 ${
              animate ? 'opacity-100' : 'opacity-0'
            }`}
            onClick={minimize}
          />

          {/* Panel */}
          <div
            className={`relative w-full sm:max-w-[460px] bg-[#0c1623] border border-white/[0.09]
              rounded-t-[28px] sm:rounded-3xl
              shadow-[0_-24px_80px_rgba(0,0,0,0.55)] sm:shadow-[0_40px_100px_rgba(0,0,0,0.65)]
              transition-all duration-[420ms] ease-out
              ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 sm:translate-y-6'}`}
          >
            {/* Gold top accent line */}
            <div className="h-[2.5px] w-full bg-gradient-to-r from-transparent via-gold-400 to-transparent rounded-t-[28px] sm:rounded-t-3xl" />

            {/* Drag handle on mobile */}
            <div className="flex justify-center pt-3 sm:hidden">
              <div className="w-9 h-1 rounded-full bg-white/[0.12]" />
            </div>

            {/* Close / minimize button */}
            <button
              type="button"
              onClick={minimize}
              aria-label="Minimize"
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-white/35 hover:text-white/75 transition-all duration-150"
            >
              <X size={14} />
            </button>

            <div className="px-7 pt-5 pb-8 sm:pt-7 sm:px-8">

              {submitted ? (
                /* ── SUCCESS ── */
                <div className="flex flex-col items-center text-center gap-4 py-6">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-500/[0.08] border border-emerald-500/[0.18] flex items-center justify-center">
                    <CheckCircle2 size={26} className="text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white mb-2">You&apos;re In</h3>
                    <p className="text-white/45 text-sm leading-relaxed max-w-[260px] mx-auto">
                      Welcome to the list. You&apos;ll be first to know about drops, restocks, and exclusive TCG releases.
                    </p>
                  </div>
                </div>

              ) : (
                /* ── MAIN ── */
                <>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-[26px] h-[26px] rounded-lg bg-gold-400/[0.12] flex items-center justify-center flex-shrink-0">
                      <Zap size={12} className="text-gold-400" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold-400">
                      SMS Updates
                    </span>
                  </div>

                  <h2 className="text-[28px] sm:text-[30px] font-black text-white leading-[1.05] mb-3">
                    Never Miss a Drop
                  </h2>

                  <p className="text-white/50 text-[13.5px] leading-relaxed mb-1.5">
                    Get text updates for new arrivals, restocks, exclusive drops, promotions, and important store updates.
                  </p>
                  <p className="text-white/30 text-[12.5px] leading-relaxed mb-5">
                    Be the first to know about limited Pokémon and TCG releases.
                  </p>

                  <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.035] border border-white/[0.06] mb-5">
                    <span className="text-base leading-none">⚡</span>
                    <p className="text-[12px] text-white/45 leading-snug">
                      <span className="text-white/70 font-semibold">Members get first access</span> to restocks and limited releases.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-2.5">
                    <input
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="First name (optional)"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/[0.09] text-white text-sm placeholder:text-white/22 focus:outline-none focus:border-gold-400/45 focus:bg-white/[0.08] hover:border-white/[0.16] transition-all duration-200"
                    />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone number"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/[0.09] text-white text-sm placeholder:text-white/22 focus:outline-none focus:border-gold-400/45 focus:bg-white/[0.08] hover:border-white/[0.16] transition-all duration-200"
                    />
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gold-400 text-navy-950 font-black text-sm tracking-wide hover:bg-gold-300 active:scale-[0.99] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_4px_18px_rgba(232,192,48,0.18)] hover:shadow-[0_4px_24px_rgba(232,192,48,0.27)] mt-1"
                    >
                      {loading ? (
                        <div className="w-4 h-4 border-2 border-navy-900/30 border-t-navy-900 rounded-full animate-spin" />
                      ) : (
                        <>Get Early Access <ArrowRight size={14} /></>
                      )}
                    </button>
                  </form>

                  <button
                    type="button"
                    onClick={fullDismiss}
                    className="w-full text-center text-[12px] text-white/22 hover:text-white/45 transition-colors mt-2 py-0.5"
                  >
                    No thanks
                  </button>

                  <p className="text-[10.5px] text-white/[0.18] leading-relaxed mt-2 text-center">
                    By subscribing, you agree to receive recurring automated marketing text messages.
                    Consent is not a condition of purchase. Reply STOP to unsubscribe.
                  </p>
                </>
              )}

            </div>
          </div>
        </div>
      )}

      {/* ── MINIMIZED SIDE TAB ── */}
      {minimized && (
        <div
          className={`fixed right-0 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center
            bg-[#0c1623] border border-white/[0.09] border-r-0 rounded-l-2xl
            shadow-[-6px_0_28px_rgba(0,0,0,0.45)]
            transition-all duration-300 ease-out
            ${tabAnimate ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}
        >
          {/* Gold vertical accent */}
          <div className="absolute left-0 top-5 bottom-5 w-[2px] bg-gradient-to-b from-transparent via-gold-400 to-transparent rounded-full" />

          {/* X button */}
          <button
            type="button"
            onClick={fullDismiss}
            aria-label="Dismiss SMS signup"
            className="mt-3 mb-1 mx-2 w-6 h-6 flex items-center justify-center rounded-full bg-white/[0.10] hover:bg-white/[0.22] text-white/55 hover:text-white transition-all duration-150"
          >
            <X size={11} />
          </button>

          {/* Reopen button — icon + label */}
          <button
            type="button"
            onClick={reopen}
            aria-label="Open SMS signup"
            className="flex flex-col items-center gap-3 pb-5 pt-1 px-3 group"
          >
            <Zap size={11} className="text-gold-400 opacity-80 group-hover:opacity-100 transition-opacity" />
            <span
              className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/40 group-hover:text-white/70 transition-colors"
              style={{ writingMode: 'vertical-lr' }}
            >
              SMS Updates
            </span>
          </button>
        </div>
      )}
    </>
  )
}
