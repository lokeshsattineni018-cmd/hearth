import { motion } from 'framer-motion'

const wordStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.3 } },
}
const wordFade = {
  hidden: { opacity: 0, y: 12, filter: 'blur(10px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.5, ease: [0.22, 0.61, 0.36, 1] } },
}
const rise = (d) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: d, ease: [0.22, 0.61, 0.36, 1] },
})

const heroCards = [
  { name: 'Herb-Crusted Salmon', time: '25 min', img: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&h=500&fit=crop&q=80' },
  { name: 'Brown Butter Gnocchi', time: '20 min', img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=500&fit=crop&q=80' },
  { name: 'Charred Cauliflower',  time: '30 min', img: 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?w=400&h=500&fit=crop&q=80' },
]

export default function Hero() {
  const words = "What's for dinner is no longer a question.".split(' ')

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-5 overflow-hidden">
      {/* Food photo backdrop */}
      <img
        src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=80"
        alt="" aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-[0.06] pointer-events-none select-none mix-blend-luminosity"
      />

      {/* Animated ember glow */}
      <motion.div
        className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[750px] h-[500px] rounded-full bg-ember/[0.07] blur-[200px] pointer-events-none"
        animate={{ scale: [1, 1.12, 1], opacity: [0.07, 0.11, 0.07] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-[40%] left-[20%] w-[350px] h-[350px] rounded-full bg-brass/[0.04] blur-[140px] pointer-events-none"
        animate={{ x: [0, -30, 20, 0], y: [0, 20, -15, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative z-10 text-center w-full max-w-4xl mx-auto pt-10 md:pt-0">
        {/* Wordmark */}
        <motion.div {...rise(0.1)} className="mb-10">
          <span className="inline-flex items-center gap-2 font-mono text-[0.62rem] tracking-[0.4em] text-brass/50 uppercase">
            <svg width="11" height="15" viewBox="0 0 16 20" fill="none" className="text-ember/80">
              <path d="M8 0C8 0 16 8 16 13C16 17 12.4 20 8 20C3.6 20 0 17 0 13C0 10 3 7 4 6C4 6 4.5 9 6 10C6 10 6 4 8 0Z" fill="currentColor"/>
            </svg>
            Hearth
          </span>
        </motion.div>

        {/* Headline — word-by-word blur reveal, gradient on "no longer a question." */}
        <motion.h1
          className="font-display text-[2.5rem] sm:text-[3.4rem] md:text-[4.5rem] lg:text-[5.5rem] font-bold leading-[1.04] tracking-[-0.03em] mb-7"
          variants={wordStagger} initial="hidden" animate="visible"
        >
          {words.map((word, i) => (
            <motion.span key={i} variants={wordFade} className="inline-block mr-[0.25em] last:mr-0">
              {i >= 5
                ? <span className="text-transparent bg-clip-text bg-gradient-to-r from-ember via-[#e88050] to-brass">{word}</span>
                : word}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subline */}
        <motion.p {...rise(0.9)} className="text-smoke text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-[1.7] mb-12">
          Six chef-built dinners a week, pre-portioned and ready in under 30 minutes.
          No app to browse, no recipe to hunt down — just cook.
        </motion.p>

        {/* CTA — glowing, shimmer on hover */}
        <motion.div {...rise(1.1)}>
          <motion.a
            href="#menu"
            className="group inline-flex items-center gap-3
                       bg-parchment text-charcoal
                       font-semibold text-base sm:text-[1.05rem]
                       px-8 py-[0.9rem] rounded-full relative overflow-hidden
                       shadow-[0_0_0_1px_rgba(250,245,236,0.15),0_4px_16px_rgba(0,0,0,0.2)]
                       hover:shadow-[0_0_0_1px_rgba(250,245,236,0.25),0_8px_30px_rgba(0,0,0,0.3)]
                       transition-shadow duration-300"
            whileHover={{ scale: 1.06, y: -3 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 400, damping: 14 }}
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-charcoal/[0.04] to-transparent
                             -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out" />
            <span className="relative z-10 flex items-center gap-3">
              See This Week's Six
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </span>
          </motion.a>
        </motion.div>

        {/* ── Card fan with real food photos (desktop) ── */}
        <div className="hidden md:flex items-end justify-center mt-20 gap-0">
          {heroCards.map((c, i) => {
            const rots = [-9, 0, 9]
            const yOff = [18, 0, 18]
            return (
              <motion.div
                key={c.name}
                className="w-[175px] rounded-2xl overflow-hidden
                           border border-white/[0.06]
                           shadow-[0_16px_50px_rgba(0,0,0,0.6)]
                           -mx-3 relative cursor-pointer
                           hover:border-brass/20 transition-[border-color] duration-300"
                style={{ zIndex: i === 1 ? 3 : 1 }}
                initial={{ opacity: 0, y: 80, rotate: 0, scale: 0.75 }}
                animate={{ opacity: 1, y: yOff[i], rotate: rots[i], scale: i === 1 ? 1 : 0.94 }}
                transition={{ duration: 1, delay: 1.5 + i * 0.12, type: 'spring', stiffness: 60, damping: 13 }}
                whileHover={{
                  y: -10,
                  rotate: 0,
                  scale: 1.08,
                  zIndex: 10,
                  boxShadow: '0 24px 60px rgba(0,0,0,0.7), 0 0 25px rgba(232,90,53,0.12)',
                  transition: { type: 'spring', stiffness: 300, damping: 18 },
                }}
              >
                <div className="relative h-[120px] overflow-hidden">
                  <img src={c.img} alt={c.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#13151A] via-transparent to-transparent" />
                </div>
                <div className="bg-charcoal-2 px-3.5 pb-3.5 pt-1">
                  <p className="font-display text-[0.75rem] font-bold text-parchment leading-tight">{c.name}</p>
                  <p className="font-mono text-[0.52rem] text-brass/40 tracking-wider uppercase mt-0.5">{c.time}</p>
                </div>
              </motion.div>
            )
          })}
        </div>


        {/* Single card — mobile */}
        <motion.div className="md:hidden mt-14 flex justify-center" {...rise(1.3)}>
          <div className="w-[210px] rounded-2xl overflow-hidden border border-white/[0.06] shadow-2xl -rotate-3">
            <img src={heroCards[0].img} alt={heroCards[0].name} className="w-full h-[130px] object-cover" />
            <div className="bg-charcoal-2 p-3.5">
              <p className="font-display text-[0.85rem] font-bold">{heroCards[0].name}</p>
              <p className="font-mono text-[0.55rem] text-brass/40 tracking-wider uppercase mt-0.5">{heroCards[0].time}</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.25 }}
        transition={{ delay: 2.5, duration: 0.8 }}
      >
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
          <svg width="16" height="24" viewBox="0 0 20 28" fill="none" className="text-smoke/60">
            <rect x="1" y="1" width="18" height="26" rx="9" stroke="currentColor" strokeWidth="1.5"/>
            <circle cx="10" cy="9" r="2" fill="currentColor">
              <animate attributeName="cy" values="9;17;9" dur="2s" repeatCount="indefinite"/>
            </circle>
          </svg>
        </motion.div>
      </motion.div>
    </section>
  )
}
