import { motion } from 'framer-motion'
import { FiArrowDown } from 'react-icons/fi'
import { siteConfig } from '../siteConfig'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80')`,
        }}
      />
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A2E0A]/80 via-[#1A2E0A]/60 to-[#1A2E0A]/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1A2E0A]/40 to-transparent" />

      {/* Decorative wood grain pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `repeating-linear-gradient(
            90deg,
            transparent,
            transparent 40px,
            rgba(200,134,10,0.3) 40px,
            rgba(200,134,10,0.3) 41px
          )`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-[#C8860A]/20 border border-[#C8860A]/40 rounded-full px-4 py-2 mb-8"
        >
          <span className="text-[#C8860A] text-sm font-semibold tracking-widest uppercase">Artesanía Panameña</span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-tight mb-6"
        >
          Ebanistería
          <br />
          <span className="text-[#C8860A] italic font-light">Don Luis</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-white/80 text-xl md:text-2xl max-w-2xl mx-auto mb-10 font-light leading-relaxed"
        >
          {siteConfig.tagline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#C8860A] hover:bg-[#E8A020] text-white font-bold text-lg px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-[#C8860A]/30 hover:shadow-xl"
          >
            Solicita tu Presupuesto Gratis
          </a>
          <a
            href="#servicios"
            className="border-2 border-white/40 hover:border-[#C8860A] text-white hover:text-[#C8860A] font-semibold text-lg px-8 py-4 rounded-full transition-all duration-300"
          >
            Ver Servicios
          </a>
        </motion.div>

        {/* Trust mini-badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-6 mt-12 text-white/60 text-sm"
        >
          <span className="flex items-center gap-2">
            <span className="text-[#C8860A]">★★★★★</span> 5.0 Google
          </span>
          <span className="text-white/30">|</span>
          <span>+20 años de experiencia</span>
          <span className="text-white/30">|</span>
          <span>+500 proyectos</span>
          <span className="text-white/30">|</span>
          <span>100% a medida</span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <FiArrowDown className="w-6 h-6 text-white/40" />
        </motion.div>
      </motion.div>
    </section>
  )
}
