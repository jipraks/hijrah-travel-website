import { Star } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'

// Testimoni — kartu putih di atas section gray-100
const TESTIMONIALS = [
  {
    quote:
      'Alhamdulillah, pelayanan Hijrah Travel luar biasa. Dari dokumen sampai ibadah semuanya terurus. Ustadz pembimbingnya sabar dan sangat membantu.',
    name: 'Bapak Ahmad Fauzi',
    role: 'Umroh Reguler — Jakarta',
    initials: 'AF',
    color: 'bg-blue-500',
  },
  {
    quote:
      'Pertama kali umroh bersama keluarga, sempat khawatir. Ternyata semua dipermudah. Hotel dekat masjid, makanan enak, tour Turkinya juga seru!',
    name: 'Ibu Siti Rahmawati',
    role: 'Umroh Plus Turki — Surabaya',
    initials: 'SR',
    color: 'bg-emerald-500',
  },
  {
    quote:
      'Tim yang profesional dan jujur. Harga sesuai dengan fasilitas, tidak ada biaya tersembunyi. Insya Allah tahun depan ikut lagi.',
    name: 'Bapak Hendra Gunawan',
    role: 'Haji Khusus — Bandung',
    initials: 'HG',
    color: 'bg-amber-500',
  },
]

export default function Testimonials() {
  return (
    <section id="testimoni" className="scroll-mt-24 bg-gray-100 py-20 lg:py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Testimoni"
          eyebrowColor="text-amber-500"
          title="Cerita Bahagia Para Jamaah"
          subtitle="Kepercayaan jamaah adalah amanah terbesar kami."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <article
              key={t.name}
              className="group cursor-pointer rounded-lg bg-white p-8 transition-all duration-200 hover:scale-[1.02]"
            >
              <div className="flex gap-1" aria-label="Rating 5 dari 5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" strokeWidth={2.5} />
                ))}
              </div>
              <p className="mt-6 text-base leading-relaxed text-gray-700">“{t.quote}”</p>
              <div className="mt-8 flex items-center gap-4">
                <span
                  className={`flex h-14 w-14 items-center justify-center rounded-full text-base font-extrabold text-white transition-transform duration-200 group-hover:scale-110 ${t.color}`}
                >
                  {t.initials}
                </span>
                <div>
                  <p className="font-extrabold tracking-tight text-gray-900">{t.name}</p>
                  <p className="mt-0.5 text-sm font-semibold text-gray-400">{t.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
