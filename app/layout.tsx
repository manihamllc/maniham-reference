import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'ManiHam — Strategic Ecommerce Distribution Partner',
  description:
    'ManiHam is a wholesale ecommerce distribution partner expanding across home, baby, and collectibles categories. We connect brands with marketplace reach.',
  keywords:
    'wholesale distributor, ecommerce partner, brand distribution, B2B supplier, marketplace seller, Pokémon TCG distributor, home products wholesale, baby products wholesale',
  openGraph: {
    title: 'ManiHam — Strategic Ecommerce Distribution Partner',
    description:
      'Connect your brand with marketplace reach. Partner with ManiHam for reliable wholesale distribution.',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-white text-slate-900">{children}</body>
    </html>
  )
}
