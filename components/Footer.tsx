import Link from 'next/link'
import Image from 'next/image'
import { Mail, MapPin, ArrowUpRight } from 'lucide-react'

const navGroups = [
  {
    title: 'Company',
    links: [
      { label: 'About ManiHam', href: '#about' },
      { label: 'Our Mission', href: '#about' },
      { label: 'How We Work', href: '#how-we-work' },
      { label: 'Growth Roadmap', href: '#roadmap' },
    ],
  },
  {
    title: 'Categories',
    links: [
      { label: 'Home & Living', href: '#categories' },
      { label: 'Baby & Kids', href: '#categories' },
      { label: 'Collectibles & TCG', href: '#categories' },
      { label: 'Future Verticals', href: '#categories' },
    ],
  },
  {
    title: 'Partner With Us',
    links: [
      { label: 'Become a Supplier', href: '#contact' },
      { label: 'Brand Partnerships', href: '#contact' },
      { label: 'Distribution Inquiry', href: '#contact' },
      { label: 'Contact Buying Team', href: '#contact' },
    ],
  },
  {
    title: 'Standards',
    links: [
      { label: 'MAP Compliance', href: '#' },
      { label: 'Brand Protection', href: '#' },
      { label: 'Wholesale Policy', href: '#' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main footer */}
        <div className="py-16 grid lg:grid-cols-5 gap-12 border-b border-white/10">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex mb-6">
              <Image
                src="/logo.png"
                alt="ManiHam"
                width={130}
                height={52}
                style={{
                  objectFit: 'contain',
                  objectPosition: 'left center',
                  filter: 'invert(1)',
                  mixBlendMode: 'screen',
                }}
              />
            </Link>

            <p className="text-white/45 text-sm leading-relaxed mb-7 max-w-xs">
              A strategic ecommerce wholesale operation built for long-term brand partnerships
              and marketplace growth across home, baby, and collectibles.
            </p>

            <div className="space-y-3">
              <a
                href="mailto:manihamllc@gmail.com"
                className="flex items-center gap-3 text-sm text-white/45 hover:text-gold-400 transition-colors duration-200 group w-fit"
              >
                <Mail size={13} className="flex-shrink-0" />
                manihamllc@gmail.com
                <ArrowUpRight
                  size={12}
                  className="opacity-0 group-hover:opacity-100 transition-opacity -ml-1"
                />
              </a>
              <div className="flex items-center gap-3 text-sm text-white/45">
                <MapPin size={13} className="flex-shrink-0" />
                United States
              </div>
            </div>

            {/* Amazon store link */}
            <a
              href="https://www.amazon.com/stores/ManiHam/page/A3DB43A6-E6CE-4C61-8141-312FA13AF9C8?lp_asin=B0F5SPW6NR&ref_=ast_bln"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center gap-2.5 text-sm text-white/45 hover:text-[#FF9900] transition-colors duration-200 group w-fit"
            >
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current flex-shrink-0" xmlns="http://www.w3.org/2000/svg">
                <path d="M13.958 10.09c0 1.232.029 2.256-.591 3.351-.502.891-1.301 1.438-2.186 1.438-1.214 0-1.922-.924-1.922-2.292 0-2.692 2.415-3.182 4.7-3.182v.685zm3.186 7.705c-.209.189-.512.201-.745.074-1.047-.87-1.234-1.274-1.803-2.103-1.726 1.759-2.948 2.285-5.187 2.285-2.649 0-4.711-1.636-4.711-4.912 0-2.557 1.387-4.296 3.361-5.148 1.711-.754 4.1-.889 5.927-1.097v-.41c0-.753.06-1.642-.384-2.294-.384-.581-1.128-.822-1.784-.822-1.211 0-2.291.622-2.554 1.91-.054.285-.264.566-.549.579l-3.075-.333c-.259-.056-.545-.267-.471-.663C6.944 1.786 9.907.5 12.579.5c1.39 0 3.207.37 4.305 1.424 1.391 1.299 1.258 3.031 1.258 4.915v4.451c0 1.338.556 1.926 1.079 2.649.185.258.225.566-.007.756l-2.07 1.1h.001zm3.501 2.572c-2.614 1.934-6.409 2.965-9.676 2.965-4.578 0-8.708-1.692-11.832-4.507-.245-.222-.027-.525.268-.353 3.371 1.96 7.537 3.141 11.843 3.141 2.904 0 6.097-.602 9.031-1.852.444-.187.814.292.366.606z"/>
              </svg>
              Visit Our Amazon Store
              <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity -ml-1" />
            </a>

            {/* Status badge */}
            <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/6 border border-white/10 text-white/50 text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
              Accepting new supplier inquiries
            </div>
          </div>

          {/* Nav groups */}
          <div className="lg:col-span-3 grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            {navGroups.map(({ title, links }) => (
              <div key={title}>
                <h4 className="text-[10px] font-black uppercase tracking-[0.18em] text-white/25 mb-5">
                  {title}
                </h4>
                <ul className="space-y-3">
                  {links.map(({ label, href }) => (
                    <li key={label}>
                      <Link
                        href={href}
                        className="text-sm text-white/50 hover:text-gold-400 transition-colors duration-200"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/25">
            &copy; {new Date().getFullYear()} ManiHam. All rights reserved.
            US Registered Business Entity.
          </p>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Service', 'Wholesale Policy'].map((label) => (
              <Link
                key={label}
                href="#"
                className="text-xs text-white/25 hover:text-white/50 transition-colors duration-200"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
