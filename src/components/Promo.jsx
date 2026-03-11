import { motion } from 'framer-motion'
import { FiCheckCircle } from 'react-icons/fi'
import { siteConfig } from '../siteConfig'

const benefits = [
  'Consulta inicial sin costo',
  'Materiales de primera calidad',
  'Diseño personalizado incluido',
  'Garantía en todos los trabajos',
  'Entrega e instalación a domicilio',
  'Trabajamos en toda la Provincia de Panamá',
]

export default function Promo() {
  return (
    <section className="relative py-24 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=1920&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1A2E0A]/95 via-[#1A2E0A]/85 to-[#1A2E0A]/60" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: offer */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-block bg-[#C8860A] rounded-full px-4 py-1 mb-6">
              <span className="text-white text-xs font-bold uppercase tracking-widest">Oferta Especial</span>
            </div>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Consulta Gratuita<br />
              <span className="text-[#C8860A] italic">para tu Proyecto</span>
            </h2>
            <p className="text-white/75 text-lg mb-8 leading-relaxed">
              ¿Tienes una idea pero no sabes por dónde empezar? Don Luis te asesora sin costo y te da un presupuesto detallado — sin compromisos.
            </p>

            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#C8860A] hover:bg-[#E8A020] text-white font-bold text-lg px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-[#C8860A]/30 hover:shadow-xl"
            >
              ¡Quiero mi Consulta Gratis!
            </a>
          </motion.div>

          {/* Right: benefits */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8"
          >
            <h3 className="font-heading text-white font-bold text-2xl mb-6">
              ¿Por qué elegir Ebanistería Don Luis?
            </h3>
            <ul className="space-y-4">
              {benefits.map((b, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-center gap-3"
                >
                  <FiCheckCircle className="w-5 h-5 text-[#C8860A] flex-shrink-0" />
                  <span className="text-white/80 text-base">{b}</span>
                </motion.li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-white/20">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#C8860A] flex items-center justify-center text-white font-heading font-bold text-lg">
                  DL
                </div>
                <div>
                  <div className="text-white font-bold">Don Luis</div>
                  <div className="text-white/60 text-sm">Maestro Ebanista · +20 años de experiencia</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
