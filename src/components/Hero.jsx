import { Plane, ShieldCheck, Star, Users } from 'lucide-react'
import Button from './ui/Button'

// Hero — poster flat: blok biru tebal, dekorasi bentuk geometris, komposisi abstrak
export default function Hero() {
  return (
    <section id="beranda" className="relative overflow-hidden bg-blue-500">
      {/* Dekorasi geometris */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-white/5" />
        <div className="absolute -bottom-32 -right-20 h-[28rem] w-[28rem] rounded-full bg-white/5" />
        <div className="absolute right-[38%] top-10 h-24 w-24 rotate-12 rounded-lg bg-white/5" />
        <div className="absolute bottom-16 left-[12%] h-16 w-16 -rotate-12 rounded-md bg-white/10" />
      </div>

      <div className="container-x relative grid items-center gap-16 py-20 lg:grid-cols-2 lg:py-28">
        {/* Copy */}
        <div className="text-center lg:text-left">
          <p className="mb-5 inline-block rounded-md bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white">
            Travel Umroh · Haji · Wisata Halal
          </p>
          <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Perjalanan Ibadah
            <span className="block text-amber-400">yang Berkah</span>
            &amp; Penuh Makna
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/85 lg:mx-0">
            Ribuan jamaah telah dipercayakan perjalanan ibadahnya bersama kami. Berizin resmi,
            pendampingan penuh, dan layanan bintang lima sejak 2014.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
            <Button as="a" href="#paket" variant="white" size="xl">
              Lihat Paket Umroh
            </Button>
            <Button as="a" href="#kontak" variant="outlineWhite" size="xl">
              Konsultasi Gratis
            </Button>
          </div>

          {/* Trust badges — flat, tanpa garis pemisah tipis */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 lg:justify-start">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-white" strokeWidth={2.5} />
              <span className="text-sm font-semibold text-white/90">Berizin Kemenag</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 fill-amber-400 text-amber-400" strokeWidth={2.5} />
              <span className="text-sm font-semibold text-white/90">Rating 4.9/5</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-white" strokeWidth={2.5} />
              <span className="text-sm font-semibold text-white/90">50.000+ Jamaah</span>
            </div>
          </div>
        </div>

        {/* Ilustrasi komposisi geometris flat */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div aria-hidden="true" className="absolute -top-10 -left-6 h-24 w-24 rounded-full bg-amber-400" />
          <div aria-hidden="true" className="absolute -bottom-8 -right-4 h-32 w-32 rotate-12 rounded-lg bg-white/20" />

          {/* Kartu tiket — color block putih, tanpa shadow */}
          <div className="relative rounded-lg bg-white p-8 transition-transform duration-200 hover:scale-[1.02]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-14 w-14 items-center justify-center rounded-md bg-blue-500">
                  <Plane className="h-7 w-7 text-white" strokeWidth={2.5} />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-400">Paket Pilihan</p>
                  <p className="text-xl font-extrabold tracking-tight text-gray-900">Umroh Reguler</p>
                </div>
              </div>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                12 Hari
              </span>
            </div>

            <div className="mt-8 flex items-end justify-between border-2 border-dashed border-gray-200 px-4 py-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gray-400">Berangkat</p>
                <p className="mt-1 text-2xl font-extrabold tracking-tight text-gray-900">Jakarta ✈ Makkah</p>
              </div>
              <p className="text-2xl font-extrabold tracking-tight text-blue-500">Rp 23,5 Jt</p>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              {['Hotel Bintang 4', 'Visa + Tiket', 'Pendamping Ustadz'].map((item) => (
                <div key={item} className="rounded-md bg-gray-100 px-3 py-3 text-center">
                  <p className="text-xs font-bold text-gray-900">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Badge rating — blok warna, tanpa shadow */}
          <div className="absolute -bottom-6 -left-4 flex items-center gap-3 rounded-lg bg-gray-900 px-5 py-4 sm:-left-10">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-400">
              <Star className="h-6 w-6 fill-gray-900 text-gray-900" strokeWidth={2.5} />
            </span>
            <div>
              <p className="text-lg font-extrabold leading-none text-white">4.9/5</p>
              <p className="mt-1 text-xs font-semibold text-gray-400">2.400+ Ulasan</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
