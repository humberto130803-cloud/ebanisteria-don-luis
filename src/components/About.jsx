import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function About() {
  return (
    <section
      id="nosotros"
      className="relative py-24 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=1920&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-[#1A2E0A]/90" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1581985673473-0784a7a44e39?w=800&q=80"
                alt="Don Luis trabajando la madera"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A2E0A]/60 to-transparent" />
              {/* Name badge */}
              <div className="absolute bottom-6 left-6 bg-[#C8860A] rounded-xl px-5 py-3">
                <div className="font-heading text-white font-bold text-lg">Don Luis</div>
                <div className="text-white/90 text-sm">Maestro Ebanista</div>
              </div>
            </div>

            {/* Floating accent card */}
            <div className="absolute -top-4 -right-4 bg-[#2D5016] border border-[#4A7A20] rounded-xl p-4 shadow-xl">
              <div className="text-[#C8860A] text-3xl font-heading font-black">+20</div>
              <div className="text-white/80 text-xs uppercase tracking-widest">Años<br/>de Arte</div>
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-block bg-[#C8860A]/20 border border-[#C8860A]/40 rounded-full px-4 py-1 mb-6">
              <span className="text-[#C8860A] text-xs font-bold uppercase tracking-widest">Nuestra Historia</span>
            </div>

            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Un taller con<br />
              <span className="text-[#C8860A] italic">alma panameña</span>
            </h2>

            <p className="text-white/75 text-lg leading-relaxed mb-6">
              {siteConfig.owner.bio}
            </p>
            <p className="text-white/75 text-lg leading-relaxed mb-10">
              {siteConfig.owner.bio2}
            </p>

            {/* Values */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {[
                ['Calidad Artesanal', 'Maderas seleccionadas y acabados perfectos'],
                ['Trato Directo', 'Hablas siempre con quien hace tu trabajo'],
                ['A tu Medida', 'Cada pieza diseñada para tu espacio'],
                ['Entrega Puntual', 'Cumplimos los plazos acordados'],
              ].map(([title, desc], i) => (
                <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4 hover:border-[#C8860A]/40 transition-colors">
                  <div className="text-[#C8860A] font-heading font-bold text-sm mb-1">{title}</div>
                  <div className="text-white/60 text-xs leading-relaxed">{desc}</div>
                </div>
              ))}
            </div>

            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#C8860A] hover:bg-[#E8A020] text-white font-bold px-7 py-4 rounded-full transition-colors"
            >
              Habla con Don Luis
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
