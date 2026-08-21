import { Plane, Phone, Mail, MapPin } from 'lucide-react'

// Icon brand: SVG inline (lucide versi baru menghapus icon brand)
function BrandIcon({ children, ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  )
}

const InstagramIcon = () => (
  <BrandIcon>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </BrandIcon>
)

const FacebookIcon = () => (
  <BrandIcon>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </BrandIcon>
)

const YoutubeIcon = () => (
  <BrandIcon>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </BrandIcon>
)

// Footer — blok gelap, tanpa divider tipis (pakai spacing & blok warna)
const COMPANY_LINKS = [
  { label: 'Tentang Kami', href: '#' },
  { label: 'Karier', href: '#' },
  { label: 'Blog & Tips', href: '#' },
  { label: 'Syarat & Ketentuan', href: '#' },
]

const SERVICE_LINKS = [
  { label: 'Umroh Reguler', href: '#paket' },
  { label: 'Umroh Plus Turki', href: '#paket' },
  { label: 'Haji Khusus', href: '#paket' },
  { label: 'Wisata Halal', href: '#layanan' },
  { label: 'Tour Religi Nusantara', href: '#layanan' },
]

const SOCIALS = [
  { icon: InstagramIcon, label: 'Instagram' },
  { icon: FacebookIcon, label: 'Facebook' },
  { icon: YoutubeIcon, label: 'YouTube' },
]

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container-x grid gap-12 py-16 lg:grid-cols-12">
        {/* Brand */}
        <div className="lg:col-span-4">
          <a href="#beranda" className="flex items-center gap-3 focus-flat rounded-md">
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-blue-500">
              <Plane className="h-6 w-6 text-white" strokeWidth={2.5} />
            </span>
            <span className="text-xl font-extrabold tracking-tight text-white">
              Hijrah<span className="text-blue-400">Travel</span>
            </span>
          </a>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-gray-400">
            Penyelenggara perjalanan ibadah umroh, haji khusus, dan wisata halal. Melayani dengan
            amanah sejak 2014, berizin resmi Kementerian Agama RI.
          </p>
          <div className="mt-6 flex gap-3">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href="#"
                aria-label={social.label}
                className="flex h-12 w-12 items-center justify-center rounded-md bg-gray-800 transition-all duration-200 hover:scale-105 hover:bg-blue-500 focus-flat"
              >
                <social.icon className="h-5 w-5 text-white" strokeWidth={2.5} />
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        <nav className="lg:col-span-2" aria-label="Perusahaan">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">Perusahaan</h3>
          <ul className="mt-5 space-y-3">
            {COMPANY_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-gray-400 transition-colors duration-200 hover:text-blue-400 focus-flat rounded-sm"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="lg:col-span-3" aria-label="Layanan">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">Layanan</h3>
          <ul className="mt-5 space-y-3">
            {SERVICE_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-gray-400 transition-colors duration-200 hover:text-blue-400 focus-flat rounded-sm"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Kontak */}
        <div className="lg:col-span-3">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">Hubungi Kami</h3>
          <ul className="mt-5 space-y-4">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" strokeWidth={2.5} />
              <span className="text-sm font-medium text-gray-400">
                Jl. Pahlawan No. 88, Menteng, Jakarta Pusat 10310
              </span>
            </li>
            <li>
              <a href="tel:+6281234567890" className="flex items-center gap-3 text-sm font-medium text-gray-400 transition-colors duration-200 hover:text-blue-400 focus-flat rounded-sm">
                <Phone className="h-5 w-5 shrink-0 text-blue-400" strokeWidth={2.5} />
                +62 812-3456-7890
              </a>
            </li>
            <li>
              <a href="mailto:assalamualaikum@hijrahtravel.id" className="flex items-center gap-3 text-sm font-medium text-gray-400 transition-colors duration-200 hover:text-blue-400 focus-flat rounded-sm">
                <Mail className="h-5 w-5 shrink-0 text-blue-400" strokeWidth={2.5} />
                halo@hijrahtravel.id
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar — blok terpisah, bukan garis tipis */}
      <div className="bg-gray-800">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 sm:flex-row">
          <p className="text-sm font-semibold text-gray-400">
            © {new Date().getFullYear()} Hijrah Travel. Seluruh hak cipta dilindungi.
          </p>
          <p className="text-xs font-medium text-gray-500">
            Berizin Kemenag RI · PPIU No. 123/2024
          </p>
        </div>
      </div>
    </footer>
  )
}
