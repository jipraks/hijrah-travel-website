import { useState } from 'react'
import { Menu, X, Plane } from 'lucide-react'
import Button from './ui/Button'

const NAV_LINKS = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Paket', href: '#paket' },
  { label: 'Cara Kerja', href: '#cara-kerja' },
  { label: 'Testimoni', href: '#testimoni' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b-2 border-gray-100 bg-white">
      <div className="container-x flex h-20 items-center justify-between">
        {/* Logo */}
        <a href="#beranda" className="flex items-center gap-3 focus-flat rounded-md" aria-label="Hijrah Travel — Beranda">
          <span className="flex h-11 w-11 items-center justify-center rounded-md bg-blue-500">
            <Plane className="h-6 w-6 text-white" strokeWidth={2.5} />
          </span>
          <span className="text-xl font-extrabold tracking-tight text-gray-900">
            Hijrah<span className="text-blue-500">Travel</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navigasi utama">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-gray-600 transition-colors duration-200 hover:text-blue-500 focus-flat rounded-md"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button as="a" href="#kontak" size="md">
            Pesan Sekarang
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className="flex h-12 w-12 items-center justify-center rounded-md bg-gray-100 text-gray-900 transition-colors duration-200 hover:bg-gray-200 focus-flat lg:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav
          className="border-t-2 border-gray-100 bg-white px-4 pb-6 pt-2 lg:hidden"
          aria-label="Navigasi mobile"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-base font-semibold text-gray-700 transition-colors duration-200 hover:bg-gray-100 hover:text-blue-500"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3">
              <Button as="a" href="#kontak" size="md" className="w-full" onClick={() => setOpen(false)}>
                Pesan Sekarang
              </Button>
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}
