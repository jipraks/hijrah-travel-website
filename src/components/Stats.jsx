// Stats — angka multi-warna (bold factor: tiap stat warna aksen berbeda)
const STATS = [
  { value: '12+', label: 'Tahun Pengalaman', color: 'text-blue-500' },
  { value: '50.000+', label: 'Jamaah Berangkat', color: 'text-emerald-500' },
  { value: '4.9/5', label: 'Rating Kepuasan', color: 'text-amber-500' },
  { value: '100%', label: 'Berizin Resmi', color: 'text-gray-900' },
]

export default function Stats() {
  return (
    <section className="bg-white py-16">
      <div className="container-x">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className={`text-4xl font-extrabold tracking-tight sm:text-5xl ${stat.color}`}>
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-gray-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
