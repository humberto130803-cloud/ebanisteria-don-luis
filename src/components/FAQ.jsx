import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiPlus, FiMinus } from 'react-icons/fi'
import { siteConfig } from '../siteConfig'

function FAQItem({ q, a, isOpen, onToggle }) {
  return (
    <div className="border border-[#EDE5D5] rounded-2xl overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-[#F5F0E8] transition-colors"
      >
        <span className="font-heading font-bold text-[#2C2C2C] text-base pr-4">{q}</span>
        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#2D5016] flex items-center justify-center text-white">
          {isOpen ? <FiMinus className="w-4 h-4" /> : <FiPlus className="w-4 h-4" />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 bg-white text-[#2C2C2C]/70 leading-relaxed">
              {a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="py-24 bg-[#1A2E0A]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-[#C8860A]/20 border border-[#C8860A]/40 rounded-full px-4 py-1 mb-4">
            <span className="text-[#C8860A] text-xs font-bold uppercase tracking-widest">Preguntas frecuentes</span>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            Todo lo que <span className="text-[#C8860A] italic">necesitas saber</span>
          </h2>
          <p className="text-white/60 text-lg">Resolvemos tus dudas más comunes antes de empezar tu proyecto.</p>
        </motion.div>

        {/* FAQ list */}
        <div className="space-y-3">
          {siteConfig.faq.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <FAQItem
                q={item.q}
                a={item.a}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-white/60 mb-4">¿Tienes otra pregunta? Escríbenos directamente.</p>
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#C8860A] hover:bg-[#E8A020] text-white font-bold px-7 py-3 rounded-full transition-colors"
          >
            Hacer una Pregunta
          </a>
        </motion.div>
      </div>
    </section>
  )
}
