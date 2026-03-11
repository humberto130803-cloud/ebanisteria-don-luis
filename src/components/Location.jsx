import { motion } from 'framer-motion'
import { FiMapPin, FiPhone, FiClock } from 'react-icons/fi'
import { siteConfig } from '../siteConfig'

export default function Location() {
  return (
    <section id="contacto" className="py-24 bg-[#F5F0E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-[#2D5016]/10 border border-[#2D5016]/20 rounded-full px-4 py-1 mb-4">
            <span className="text-[#2D5016] text-xs font-bold uppercase tracking-widest">Encuéntranos</span>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#2C2C2C] mb-4">
            Visítanos o <span className="text-[#C8860A] italic">Contáctanos</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            {/* Address */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#EDE5D5]">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#2D5016] flex items-center justify-center flex-shrink-0">
                  <FiMapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-[#2C2C2C] mb-1">Dirección</h3>
                  <p className="text-[#2C2C2C]/70">{siteConfig.address}</p>
                  <a
                    href={siteConfig.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#C8860A] text-sm font-medium mt-2 hover:underline"
                  >
                    Ver en Google Maps →
                  </a>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#EDE5D5]">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#C8860A] flex items-center justify-center flex-shrink-0">
                  <FiPhone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-[#2C2C2C] mb-1">Teléfono / WhatsApp</h3>
                  <a href={`tel:${siteConfig.phone}`} className="text-[#2D5016] font-bold text-xl hover:text-[#C8860A] transition-colors">
                    {siteConfig.phone}
                  </a>
                  <br />
                  <a
                    href={siteConfig.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#C8860A] text-sm font-medium mt-1 hover:underline"
                  >
                    Escribir por WhatsApp →
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#EDE5D5]">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#2D5016] flex items-center justify-center flex-shrink-0">
                  <FiClock className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-bold text-[#2C2C2C] mb-3">Horario de Atención</h3>
                  <div className="space-y-2">
                    {siteConfig.hours.map((h, i) => (
                      <div key={i} className="flex justify-between text-sm">
                        <span className="text-[#2C2C2C]/70">{h.day}</span>
                        <span className={`font-medium ${h.time === 'Cerrado' ? 'text-red-500' : 'text-[#2D5016]'}`}>
                          {h.time}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="text-[#2C2C2C]/50 text-xs mt-3">
                    * Para confirmar disponibilidad, contáctenos por WhatsApp.
                  </p>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebe5b] text-white font-bold text-lg py-4 rounded-2xl transition-colors shadow-lg w-full"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              Escribir por WhatsApp
            </a>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl overflow-hidden shadow-lg h-full min-h-[450px]"
          >
            <iframe
              title="Ubicación Ebanistería Don Luis"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.1!2d-79.5347!3d8.9943!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8faca8b1b1b1b1b1%3A0x1!2sAv.+Jos%C3%A9+Mar%C3%ADa+Torrijos%2C+Panam%C3%A1!5e0!3m2!1ses!2spa!4v1700000000000!5m2!1ses!2spa"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '450px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
