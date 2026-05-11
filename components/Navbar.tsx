'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X, ShoppingBag } from 'lucide-react'

const AMAZON_URL =
  'https://www.amazon.com/stores/ManiHam/page/A3DB43A6-E6CE-4C61-8141-312FA13AF9C8?lp_asin=B0F5SPW6NR&ref_=ast_bln'

const navLinks = [
  { href: '#product', label: 'Product' },
  { href: '#categories', label: 'Categories' },
  { href: '#how-we-work', label: 'For Partners' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/96 backdrop-blur-md border-b border-slate-200 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link href="/" className="inline-flex">
            <Image
              src="/logo.png"
              alt="ManiHam"
              width={110}
              height={44}
              style={{
                objectFit: 'contain',
                objectPosition: 'left center',
                filter: scrolled ? 'none' : 'none',
                mixBlendMode: scrolled ? 'multiply' : 'multiply',
                transition: 'filter 0.3s ease',
              }}
              priority
            />
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-sm font-medium text-slate-600 hover:text-navy-900 transition-colors duration-200"
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={AMAZON_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold bg-navy-900 text-white hover:bg-navy-800 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <ShoppingBag size={14} />
              Shop on Amazon
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 rounded-b-2xl shadow-xl mb-2">
            <div className="flex flex-col py-3">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="px-6 py-3.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-navy-900 transition-colors"
                >
                  {label}
                </Link>
              ))}
              <div className="px-6 pt-4 pb-5 border-t border-slate-100 mt-2">
                <a
                  href={AMAZON_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full px-5 py-3.5 rounded-xl text-sm font-bold bg-navy-900 text-white hover:bg-navy-800 transition-colors"
                >
                  <ShoppingBag size={14} />
                  Shop on Amazon
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
