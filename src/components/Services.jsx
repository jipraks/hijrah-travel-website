import { Compass, Landmark, Palmtree, Map } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'

// Layanan — blok emerald tebal, kartu putih "color block"
const SERVICES = [
  {
    icon: Compass,
    title: 'Umroh Reguler & Plus',
    desc: 'Paket umroh terjangkau dengan hotel bintang 4–5, tanpa ribet. Jadwal berangkat setiap bulan.',
    circle: 'bg-white text-emerald-600',
    hover: 'hover:bg-emerald-50',
  },
  {
    icon: Landmark,
    title: 'Haji Khusus',
    desc: 'Pendampingan lengkap haji khusus (ONH Plus) dengan pembimbing berpengalaman.',
    circle: 'bg-white text-emerald-600',
    hover: 'hover:bg-emerald-50',
  },
  {
    icon: Palmtree,
    title: 'Wisata Halal',
    desc: 'Tur halal ke Turki, Yordania, Malaysia, dan destinasi dunia yang aman & nyaman.',
    circle: 'bg-white text-emerald-600',
    hover: 'hover:bg-emerald-50',
  },
  {
    icon: Map,
    title: 'Tour Religi Nusantara',
    desc: 'Ziarah dan wisata religi ke destinasi bersejarah di dalam negeri bersama rombongan.',
    circle: 'bg-white text-emerald-600',
    hover: 'hover:bg-emerald-50',
  },
]

export default function Services() {
  return (
    <section id="layanan" className="relative scroll-mt-24 overflow-hidden bg-emerald-500 py-20 lg:py-24">
      {/* Dekorasi geometris */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-28 -top-28 h-96 w-96 rounded-full bg-white/5" />
        <div className="absolute -bottom-24 -left-24 h-80 w-80 rotate-45 rounded-lg bg-white/5" />
      </div>

      <div className="container-x relative">
        <SectionHeading
          eyebrow="Layanan Kami"
          eyebrowColor="text-white"
          title="Perjalanan Ibadah & Wisata, Satu Pintu"
          subtitle="Semua kebutuhan perjalanan halal Anda kami urus dari A sampai Z — berangkat dengan tenang, pulang membawa berkah."
          dark
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <article
              key={service.title}
              className={`group cursor-pointer rounded-lg bg-white p-8 transition-all duration-200 hover:scale-[1.02] ${service.hover}`}
            >
              <span
                className={`flex h-16 w-16 items-center justify-center rounded-md transition-transform duration-200 group-hover:scale-110 ${service.circle}`}
              >
                <service.icon className="h-8 w-8" strokeWidth={2.5} />
              </span>
              <h3 className="mt-6 text-xl font-extrabold tracking-tight text-gray-900">{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-500">{service.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
