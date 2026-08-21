import { useState } from 'react'
import { Plus } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'

// FAQ — border-2 tebal antar item (exception design system)
const FAQS = [
  {
    q: 'Apakah Hijrah Travel berizin resmi?',
    a: 'Ya. Hijrah Travel memiliki izin resmi dari Kementerian Agama RI sebagai Penyelenggara Perjalanan Ibadah Umroh (PPIU) dan perizinan lengkap untuk haji khusus. Anda bisa meminta salinan izin kapan saja.',
  },
  {
    q: 'Bagaimana sistem pembayarannya?',
    a: 'Pembayaran dapat dilakukan secara bertahap (cicilan) hingga 3 bulan sebelum keberangkatan. Kami tidak memungut biaya tersembunyi — semua rincian biaya disampaikan secara transparan di awal.',
  },
  {
    q: 'Apakah ada pendampingan selama di Tanah Suci?',
    a: 'Tentu. Setiap rombongan didampingi oleh pembimbing umroh bersertifikat dan tim medis, 24 jam selama di Makkah dan Madinah. Anda tidak akan berjalan sendiri.',
  },
  {
    q: 'Bisakah membawa keluarga atau anak-anak?',
    a: 'Bisa. Kami menyediakan paket keluarga dengan harga khusus untuk anak. Tim kami akan memastikan kebutuhan anak-anak selama perjalanan terlayani dengan baik.',
  },
  {
    q: 'Apa saja yang perlu disiapkan untuk mendaftar?',
    a: 'Cukup KTP, paspor aktif (minimal 8 bulan masa berlaku), dan pas foto. Tim kami akan membantu proses pengurusan visa serta kelengkapan dokumen lainnya.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="scroll-mt-24 bg-white py-20 lg:py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="FAQ"
          eyebrowColor="text-blue-500"
          title="Pertanyaan yang Sering Diajukan"
          subtitle="Belum menemukan jawaban? Hubungi tim kami, siap membantu 7 hari seminggu."
        />

        <div className="mx-auto max-w-3xl space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={faq.q}
                className={`rounded-md border-2 transition-colors duration-200 ${
                  isOpen ? 'border-blue-500' : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <button
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left focus-flat rounded-md"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                >
                  <span className="text-base font-extrabold tracking-tight text-gray-900 sm:text-lg">
                    {faq.q}
                  </span>
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md transition-all duration-200 ${
                      isOpen ? 'rotate-45 bg-blue-500 text-white' : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    <Plus className="h-5 w-5" strokeWidth={3} />
                  </span>
                </button>
                {isOpen && (
                  <div id={`faq-panel-${index}`} className="border-t-2 border-gray-100 px-6 py-5">
                    <p className="text-sm leading-relaxed text-gray-600 sm:text-base">{faq.a}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
