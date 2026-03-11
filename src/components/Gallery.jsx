import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
    label: 'Sala de estar',
    size: 'large',
  },
  {
    src: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600&q=80',
    label: 'Dormitorio',
    size: 'small',
  },
  {
    src: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=600&q=80',
    label: 'Cocina en madera',
    size: 'small',
  },
  {
    src: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=800&q=80',
    label: 'Comedor',
    size: 'medium',
  },
  {
    src: 'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=600&q=80',
    label: 'Closet personalizado',
    size: 'medium',
  },
  {
    src: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&q=80',
    label: 'Trabajo artesanal',
    size: 'small',
  },
]

export default function Gallery() {
  return (
    <section className="py-24 bg-[#1A2E0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-[#C8860A]/20 border border-[#C8860A]/40 rounded-full px-4 py-1 mb-4">
            <span className="text-[#C8860A] text-xs font-bold uppercase tracking-widest">Nuestro trabajo</span>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            Galería de <span className="text-[#C8860A] italic">Proyectos</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Cada proyecto cuenta una historia. Así lucen los hogares que hemos transformado con madera artesanal.
          </p>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`group relative overflow-hidden rounded-2xl ${
                img.size === 'large' ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              <div className={`relative overflow-hidden ${
                img.size === 'large' ? 'h-72 md:h-full min-h-[400px]' :
                img.size === 'medium' ? 'h-56 md:h-64' : 'h-48 md:h-56'
              }`}>
                <img
                  src={img.src}
                  alt={img.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A2E0A]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="bg-[#C8860A] text-white text-sm font-semibold px-3 py-1 rounded-full">
                    {img.label}
                  </span>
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
          className="text-center mt-12"
        >
          <p className="text-white/50 text-sm mb-5">¿Tienes un proyecto en mente? Cuéntanos y te hacemos un presupuesto gratis.</p>
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-2 border-[#C8860A] text-[#C8860A] hover:bg-[#C8860A] hover:text-white font-bold px-8 py-4 rounded-full transition-all duration-300"
          >
            Iniciar mi Proyecto
          </a>
        </motion.div>
      </div>
    </section>
  )
}
