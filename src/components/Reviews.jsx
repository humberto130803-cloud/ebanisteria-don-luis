import { motion } from 'framer-motion'
import { FaStar, FaGoogle } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Reviews() {
  return (
    <section id="reseñas" className="py-24 bg-[#F5F0E8]">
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
            <span className="text-[#2D5016] text-xs font-bold uppercase tracking-widest">Lo que dicen nuestros clientes</span>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#2C2C2C] mb-4">
            Opiniones <span className="text-[#C8860A] italic">Reales</span>
          </h2>
          {/* Google rating */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <FaGoogle className="w-6 h-6 text-[#4285F4]" />
            <div className="flex text-[#C8860A] text-xl">
              {[1,2,3,4,5].map(s => <FaStar key={s} />)}
            </div>
            <span className="font-heading font-bold text-[#2C2C2C] text-xl">5.0</span>
            <span className="text-[#2C2C2C]/50">en Google</span>
          </div>
        </motion.div>

        {/* Review cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow border border-[#EDE5D5]"
            >
              {/* Stars */}
              <div className="flex text-[#C8860A] mb-4">
                {[...Array(review.stars)].map((_, s) => (
                  <FaStar key={s} className="w-4 h-4" />
                ))}
              </div>

              {/* Quote */}
              <div className="relative mb-6">
                <span className="absolute -top-2 -left-1 font-heading text-6xl text-[#C8860A]/20 leading-none">"</span>
                <p className="text-[#2C2C2C]/70 text-base leading-relaxed italic relative z-10 pl-4">
                  {review.text}
                </p>
              </div>

              {/* Reviewer */}
              <div className="flex items-center gap-3 pt-4 border-t border-[#EDE5D5]">
                <div className="w-10 h-10 rounded-full bg-[#2D5016] flex items-center justify-center text-white font-heading font-bold text-sm">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-[#2C2C2C] text-sm">{review.name}</div>
                  <div className="text-[#2C2C2C]/50 text-xs">{review.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mt-12 bg-[#2D5016] rounded-2xl p-8"
        >
          <p className="text-white font-heading font-bold text-2xl mb-2">¿Listo para tu proyecto?</p>
          <p className="text-white/70 mb-6">Únete a cientos de clientes satisfechos. Presupuesto gratis, sin compromiso.</p>
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#C8860A] hover:bg-[#E8A020] text-white font-bold px-8 py-4 rounded-full transition-colors"
          >
            Solicitar Presupuesto Ahora
          </a>
        </motion.div>
      </div>
    </section>
  )
}
