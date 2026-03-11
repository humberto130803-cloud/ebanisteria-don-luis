import { FiPhone, FiMapPin, FiClock } from 'react-icons/fi'
import { siteConfig } from '../siteConfig'

const navLinks = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#reseñas', label: 'Reseñas' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Footer() {
  return (
    <footer className="bg-[#0F1C06] text-white/70">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <img src="/logo.svg" alt="Ebanistería Don Luis" className="h-12 w-12" />
              <div>
                <div className="font-heading text-white text-xl font-bold leading-none">Ebanistería</div>
                <div className="font-heading text-[#C8860A] text-lg font-light leading-none">Don Luis</div>
              </div>
            </div>
            <p className="text-white/60 leading-relaxed mb-6 max-w-sm">
              Artesanía en madera hecha a medida, con orgullo panameño. Más de 20 años creando muebles que duran toda la vida.
            </p>
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5b] text-white font-bold px-5 py-3 rounded-full text-sm transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              WhatsApp
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-heading text-white font-bold text-base mb-5 uppercase tracking-widest text-sm">Navegación</h4>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-[#C8860A] transition-colors text-sm">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-white font-bold text-base mb-5 uppercase tracking-widest text-sm">Contacto</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <FiPhone className="w-4 h-4 text-[#C8860A] mt-0.5 flex-shrink-0" />
                <a href={`tel:${siteConfig.phone}`} className="text-sm hover:text-[#C8860A] transition-colors">
                  {siteConfig.phone}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <FiMapPin className="w-4 h-4 text-[#C8860A] mt-0.5 flex-shrink-0" />
                <span className="text-sm leading-relaxed">{siteConfig.address}</span>
              </div>
              <div className="flex items-start gap-3">
                <FiClock className="w-4 h-4 text-[#C8860A] mt-0.5 flex-shrink-0" />
                <div className="text-sm space-y-1">
                  {siteConfig.hours.map((h, i) => (
                    <div key={i}>
                      <span className="text-white/40">{h.day}:</span>{' '}
                      <span className={h.time === 'Cerrado' ? 'text-red-400' : 'text-white/70'}>{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/40">
          <span>© {new Date().getFullYear()} Ebanistería Don Luis. Todos los derechos reservados.</span>
          <span>
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C8860A] hover:text-[#E8A020] transition-colors"
            >
              Axiom Software & AI Solutions
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}
