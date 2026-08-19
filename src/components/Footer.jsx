import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="relative pt-24 pb-12 overflow-hidden">
      {/* Gradient separator */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-brass/15 to-transparent z-10" />

      {/* Food backdrop */}
      <img
        src="https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=1600&q=80"
        alt="" aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-[0.04] pointer-events-none select-none mix-blend-luminosity"
      />

      <motion.div
        className="max-w-[1200px] mx-auto px-5 md:px-8 text-center"
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <p className="font-display text-lg md:text-xl text-parchment/80 mb-3">
          Hearth — one box, six dinners.
        </p>
        <p className="font-mono text-[0.7rem] text-smoke/40">
          © 2026 Hearth
        </p>
      </motion.div>
    </footer>
  )
}
