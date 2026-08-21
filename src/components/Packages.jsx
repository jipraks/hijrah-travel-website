import { Check, Star } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import Button from './ui/Button'

// Paket — pricing: tier populer lebih besar (bold factor: dramatic scale)
const PACKAGES = [
  {
    name: 'Umroh Reguler',
    duration: '12 Hari',
    price: 'Rp 23,5 Jt',
    desc: 'Paket hemat untuk ibadah umroh pertama Anda.',
    features: [
      'Hotel bintang 4 dekat Masjidil Haram',
      'Visa & tiket pesawat PP',
      'Transportasi bus full AC',
      'Pembimbing umroh bersertifikat',
      'Konsumsi halal 3x sehari',
    ],
    featured: false,
    card: 'bg-gray-100 hover:bg-gray-200',
    button: 'secondary',
  },
  {
    name: 'Umroh Plus Turki',
    duration: '15 Hari',
    price: 'Rp 32,9 Jt',
    desc: 'Umroh ditambah wisata halal Istanbul & Ankara.',
    features: [
      'Semua fasilitas Umroh Reguler',
      'Hotel bintang 5 di Makkah & Madinah',
      'Tour Istanbul, Ankara & Cappadocia',
      'Makanan halal internasional',
      'Dokumentasi profesional',
      'Asuransi perjalanan penuh',
    ],
    featured: true,
    card: 'bg-blue-500 hover:bg-blue-600 text-white',
    button: 'white',
  },
  {
    name: 'Haji Khusus',
    duration: '24 Hari',
    price: 'Rp 145 Jt',
    desc: 'Haji khusus ONH Plus dengan pelayanan premium.',
    features: [
      'Kuota haji khusus (ONH Plus)',
      'Hotel 5 menit dari Masjidil Haram',
      'Pembimbing haji senior',
      'Muthawif profesional',
      'Katering premium 3x sehari',
    ],
    featured: false,
    card: 'bg-gray-100 hover:bg-gray-200',
    button: 'secondary',
  },
]

export default function Packages() {
  return (
    <section id="paket" className="scroll-mt-24 bg-white py-20 lg:py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Paket & Harga"
          eyebrowColor="text-emerald-500"
          title="Pilih Paket Sesuai Kebutuhan Anda"
          subtitle="Harga transparan, tanpa biaya tersembunyi. Semua paket sudah termasuk visa, tiket, hotel, dan pendampingan."
        />

        <div className="grid items-start gap-8 lg:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <article
              key={pkg.name}
              className={`group relative cursor-pointer rounded-lg p-8 transition-all duration-200 hover:scale-[1.02] lg:hover:scale-[1.03] ${
                pkg.featured ? 'lg:scale-105 lg:hover:scale-[1.07]' : ''
              } ${pkg.card}`}
            >
              {pkg.featured && (
                <span className="absolute -top-4 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-amber-400 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-gray-900">
                  <Star className="h-3.5 w-3.5 fill-gray-900" strokeWidth={2.5} />
                  Terpopuler
                </span>
              )}

              <p
                className={`text-xs font-bold uppercase tracking-[0.2em] ${
                  pkg.featured ? 'text-white/80' : 'text-gray-400'
                }`}
              >
                {pkg.duration}
              </p>
              <h3 className={`mt-2 text-2xl font-extrabold tracking-tight ${pkg.featured ? 'text-white' : 'text-gray-900'}`}>
                {pkg.name}
              </h3>
              <p className={`mt-2 text-sm ${pkg.featured ? 'text-white/85' : 'text-gray-500'}`}>{pkg.desc}</p>

              <p className={`mt-6 text-4xl font-extrabold tracking-tight ${pkg.featured ? 'text-white' : 'text-blue-500'}`}>
                {pkg.price}
                <span className={`block mt-1 text-xs font-semibold uppercase tracking-wider ${pkg.featured ? 'text-white/70' : 'text-gray-400'}`}>
                  / orang
                </span>
              </p>

              <ul className="mt-8 space-y-3">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${
                        pkg.featured ? 'bg-white/20 text-white' : 'bg-emerald-100 text-emerald-600'
                      }`}
                    >
                      <Check className="h-4 w-4" strokeWidth={3} />
                    </span>
                    <span className={`text-sm font-medium ${pkg.featured ? 'text-white/90' : 'text-gray-700'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <Button as="a" href="#kontak" variant={pkg.button} size="lg" className="w-full">
                  {pkg.featured ? 'Pesan Paket Ini' : 'Pilih Paket'}
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
