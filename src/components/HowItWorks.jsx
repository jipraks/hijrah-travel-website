import { MessageCircle, ClipboardList, FileCheck, Plane } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'

// Cara Kerja — section gelap (gray-900), dekorasi geometris putih transparan
const STEPS = [
  {
    icon: MessageCircle,
    num: '01',
    title: 'Konsultasi Gratis',
    desc: 'Ceritakan rencana perjalanan Anda, tim kami bantu pilihkan paket terbaik sesuai budget.',
  },
  {
    icon: ClipboardList,
    num: '02',
    title: 'Pilih Paket',
    desc: 'Tentukan paket & tanggal keberangkatan. Kami siapkan simulasi biaya secara transparan.',
  },
  {
    icon: FileCheck,
    num: '03',
    title: 'Pendaftaran & Visa',
    desc: 'Lengkapi dokumen, kami urus visa, tiket, hotel, dan perlengkapan ibadah Anda.',
  },
  {
    icon: Plane,
    num: '04',
    title: 'Berangkat & Didampingi',
    desc: 'Terbang bersama rombongan dengan pembimbing profesional hingga kembali ke tanah air.',
  },
]

export default function HowItWorks() {
  return (
    <section id="cara-kerja" className="relative scroll-mt-24 overflow-hidden bg-gray-900 py-20 lg:py-24">
      {/* Dekorasi: lingkaran & kotak besar low-opacity */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-white/5" />
        <div className="absolute -right-20 -top-24 h-80 w-80 rotate-12 rounded-lg bg-white/5" />
        <div className="absolute bottom-10 right-1/4 h-16 w-16 rotate-45 rounded-md bg-blue-500/20" />
      </div>

      <div className="container-x relative">
        <SectionHeading
          eyebrow="Cara Kerja"
          eyebrowColor="text-blue-400"
          title="4 Langkah Mudah Menuju Ibadah"
          subtitle="Proses yang jelas, cepat, dan tanpa ribet — dari konsultasi hingga kepulangan."
          dark
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <article
              key={step.num}
              className="group cursor-pointer rounded-lg bg-gray-800 p-8 transition-all duration-200 hover:scale-[1.02] hover:bg-gray-700"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-14 w-14 items-center justify-center rounded-md bg-blue-500 transition-transform duration-200 group-hover:scale-110">
                  <step.icon className="h-7 w-7 text-white" strokeWidth={2.5} />
                </span>
                <span className="text-4xl font-extrabold tracking-tight text-white/10">{step.num}</span>
              </div>
              <h3 className="mt-6 text-lg font-extrabold tracking-tight text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-400">{step.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
