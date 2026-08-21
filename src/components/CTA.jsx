import { Send } from 'lucide-react'
import Button from './ui/Button'

// CTA — blok amber tebal + form konsultasi (input flat: bg-gray-100, focus border-2)
export default function CTA() {
  return (
    <section id="kontak" className="relative scroll-mt-24 overflow-hidden bg-amber-500 py-20 lg:py-24">
      {/* Dekorasi geometris */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-white/10" />
        <div className="absolute -bottom-28 -right-16 h-96 w-96 rotate-12 rounded-lg bg-white/5" />
      </div>

      <div className="container-x relative grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-white/80">
            Konsultasi Gratis
          </p>
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Siap Memulai Perjalanan Ibadah Anda?
          </h2>
          <p className="mt-5 max-w-lg text-lg text-white/90">
            Isi nomor WhatsApp Anda, tim kami akan menghubungi dalam 1×24 jam untuk membantu
            merencanakan perjalanan terbaik Anda.
          </p>
        </div>

        {/* Form — kartu putih, input flat sesuai design system */}
        <form
          className="rounded-lg bg-white p-8 transition-transform duration-200 hover:scale-[1.02]"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="space-y-5">
            <div>
              <label htmlFor="nama" className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-500">
                Nama Lengkap
              </label>
              <input
                id="nama"
                type="text"
                placeholder="cth: Ahmad Fauzi"
                className="h-14 w-full rounded-md border-2 border-transparent bg-gray-100 px-4 text-gray-900 placeholder-gray-400 transition-all duration-200 focus:border-blue-500 focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="wa" className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-500">
                Nomor WhatsApp
              </label>
              <input
                id="wa"
                type="tel"
                placeholder="cth: 0812 3456 7890"
                className="h-14 w-full rounded-md border-2 border-transparent bg-gray-100 px-4 text-gray-900 placeholder-gray-400 transition-all duration-200 focus:border-blue-500 focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="paket" className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-500">
                Paket yang Diminati
              </label>
              <select
                id="paket"
                className="h-14 w-full cursor-pointer rounded-md border-2 border-transparent bg-gray-100 px-4 text-gray-900 transition-all duration-200 focus:border-blue-500 focus:bg-white focus:outline-none"
                defaultValue=""
              >
                <option value="" disabled>
                  Pilih paket…
                </option>
                <option>Umroh Reguler</option>
                <option>Umroh Plus Turki</option>
                <option>Haji Khusus</option>
                <option>Wisata Halal</option>
                <option>Tour Religi Nusantara</option>
              </select>
            </div>
            <Button type="submit" variant="primary" size="lg" className="w-full">
              <Send className="h-5 w-5" strokeWidth={2.5} />
              Kirim & Konsultasi Sekarang
            </Button>
            <p className="text-center text-xs font-semibold text-gray-400">
              Gratis · Tanpa komitmen · Data Anda aman
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}
