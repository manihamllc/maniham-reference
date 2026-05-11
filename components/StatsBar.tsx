const stats = [
  { value: '3+', label: 'Active Categories', sub: 'Home · Baby · Collectibles' },
  { value: '100%', label: 'Launch Sell-Through', sub: 'First product — sold out' },
  { value: 'B2B', label: 'Wholesale-First', sub: 'Built for distributors' },
  { value: 'US', label: 'Registered Entity', sub: 'Resale cert ready' },
]

export default function StatsBar() {
  return (
    <section className="bg-navy-900 border-y border-navy-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-navy-800">
          {stats.map(({ value, label, sub }) => (
            <div key={label} className="py-9 px-6 text-center">
              <div className="text-3xl font-black text-gold-500 mb-1">{value}</div>
              <div className="text-sm font-semibold text-white/80 mb-0.5">{label}</div>
              <div className="text-xs text-white/35">{sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
