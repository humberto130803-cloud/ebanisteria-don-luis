import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function CTA() {
  return (
    <section className="relative py-24 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1610993191689-1b0e63e71d6a?w=1920&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-[#2D5016]/90" />

      {/* Decorative accent lines */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C8860A] to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C8860A] to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-block bg-[#C8860A] rounded-full px-4 py-1 mb-6">
            <span className="text-white text-xs font-bold uppercase tracking-widest">Empieza Hoy</span>
          </div>

          <h2 className="font-heading text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Tu hogar merece<br />
            <span className="text-[#C8860A] italic">lo mejor en madera</span>
          </h2>

          <p className="text-white/75 text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Transforma tu espacio con piezas únicas, hechas a tu medida y con los mejores materiales. Contáctanos y obtén tu presupuesto completamente gratis.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#C8860A] hover:bg-[#E8A020] text-white font-bold text-lg px-10 py-5 rounded-full transition-all duration-300 shadow-lg hover:shadow-[#C8860A]/30 hover:shadow-2xl"
            >
              Solicitar Presupuesto Gratis
            </a>
            <a
              href={`tel:${siteConfig.phone}`}
              className="border-2 border-white/50 hover:border-white text-white hover:bg-white/10 font-bold text-lg px-10 py-5 rounded-full transition-all duration-300"
            >
              Llamar: {siteConfig.phone}
            </a>
          </div>

          {/* Micro-trust */}
          <div className="flex flex-wrap justify-center gap-6 mt-10 text-white/50 text-sm">
            <span>✓ Sin costo ni compromiso</span>
            <span>✓ Respuesta en menos de 1 hora</span>
            <span>✓ +500 clientes satisfechos</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
