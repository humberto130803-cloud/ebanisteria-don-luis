import { motion } from 'framer-motion'
import { FaCouch, FaDoorOpen, FaArchway, FaUtensils, FaBriefcase, FaTools, FaTree, FaComments } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

const iconMap = {
  FaCouch, FaDoorOpen, FaArchway, FaUtensils, FaBriefcase, FaTools, FaTree, FaComments,
}

const serviceImages = [
  'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80',
  'https://images.unsplash.com/photo-1567016432779-094069958ea5?w=600&q=80',
  'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=600&q=80',
  'https://images.unsplash.com/photo-1618220179428-22790b461013?w=600&q=80',
  'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=600&q=80',
  'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&q=80',
  'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=600&q=80',
  'https://images.unsplash.com/photo-1565182999561-18d7dc61c393?w=600&q=80',
]

export default function Services() {
  return (
    <section id="servicios" className="py-24 bg-[#F5F0E8]">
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
            <span className="text-[#2D5016] text-xs font-bold uppercase tracking-widest">Lo que hacemos</span>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#2C2C2C] mb-4">
            Nuestros <span className="text-[#C8860A] italic">Servicios</span>
          </h2>
          <p className="text-[#2C2C2C]/60 text-lg max-w-2xl mx-auto">
            Desde un mueble sencillo hasta la remodelación completa en madera de tu hogar. Todo hecho a tu medida.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon]
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                {/* Background image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url('${serviceImages[i]}')` }}
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A2E0A]/95 via-[#1A2E0A]/70 to-[#1A2E0A]/20 group-hover:from-[#2D5016]/95 transition-colors duration-300" />

                {/* Content */}
                <div className="relative z-10 p-6 flex flex-col h-56 justify-end">
                  <div className="mb-3">
                    <div className="w-10 h-10 rounded-xl bg-[#C8860A]/20 border border-[#C8860A]/40 flex items-center justify-center mb-3 group-hover:bg-[#C8860A] transition-colors duration-300">
                      {Icon && <Icon className="w-5 h-5 text-[#C8860A] group-hover:text-white transition-colors duration-300" />}
                    </div>
                    <h3 className="font-heading text-white font-bold text-base mb-2 leading-tight">
                      {service.title}
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed line-clamp-3">
                      {service.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-14"
        >
          <p className="text-[#2C2C2C]/60 mb-5">¿No ves lo que buscas? Consúltanos — hacemos prácticamente cualquier trabajo en madera.</p>
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#2D5016] hover:bg-[#4A7A20] text-white font-bold px-8 py-4 rounded-full transition-colors shadow-lg"
          >
            Consultar por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}
