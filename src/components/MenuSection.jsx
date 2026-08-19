import { useRef } from 'react'
import { motion, useMotionValue, useTransform } from 'framer-motion'

const meals = [
  { id: 'salmon',      name: 'Herb-Crusted Salmon',      meta: 'Serves 2 · 25 min · 540 cal', desc: 'Wild-caught salmon, brown butter, charred lemon',    img: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&h=800&fit=crop&q=80' },
  { id: 'gnocchi',     name: 'Brown Butter Gnocchi',      meta: 'Serves 2 · 20 min · 610 cal', desc: 'Pan-seared potato gnocchi, sage, toasted walnuts',    img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&h=800&fit=crop&q=80' },
  { id: 'cauliflower', name: 'Charred Cauliflower Steak', meta: 'Serves 2 · 30 min · 480 cal', desc: 'Whole cauliflower, tahini, pomegranate, herb oil',    img: 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?w=600&h=800&fit=crop&q=80' },
  { id: 'short-rib',   name: 'Miso-Glazed Short Rib',    meta: 'Serves 2 · 35 min · 690 cal', desc: 'Slow-braised short rib, miso glaze, scallion rice',  img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&h=800&fit=crop&q=80' },
  { id: 'beet',        name: 'Roasted Beet & Burrata',    meta: 'Serves 2 · 15 min · 390 cal', desc: 'Heirloom beets, whipped burrata, hazelnut crumble',  img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=800&fit=crop&q=80' },
  { id: 'chicken',     name: 'Lemon Herb Chicken',        meta: 'Serves 2 · 25 min · 520 cal', desc: 'Pan-roasted chicken thigh, charred lemon, herb jus', img: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=600&h=800&fit=crop&q=80' },
]

/* ── Image-forward recipe card with 3D mouse tilt ── */
function RecipeCard({ meal, index }) {
  const ref = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotX = useTransform(my, [-0.5, 0.5], [4, -4])
  const rotY = useTransform(mx, [-0.5, 0.5], [-4, 4])

  const onMove = (e) => {
    if (!ref.current) return
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => { mx.set(0); my.set(0) }

  return (
    <motion.article
      ref={ref}
      className="group relative rounded-2xl overflow-hidden cursor-default
                 border border-white/[0.05] hover:border-ember/15
                 h-[380px] md:h-[430px]
                 transition-[border-color] duration-500"
      style={{ rotateX: rotX, rotateY: rotY, transformPerspective: 900 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 0.61, 0.36, 1] }}
      whileHover={{ boxShadow: '0 0 40px rgba(232,90,53,0.08), 0 28px 64px rgba(0,0,0,0.45)' }}
    >
      {/* Food photo — fills entire card */}
      <img
        src={meal.img}
        alt={meal.name}
        className="absolute inset-0 w-full h-full object-cover
                   group-hover:scale-[1.06] transition-transform duration-700 ease-out"
        loading="lazy"
      />

      {/* Dark gradient overlay — heavier at bottom for text */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/40 to-transparent
                      group-hover:via-[#0B0D10]/50 transition-all duration-500" />

      {/* Brass pin */}
      <div className="absolute top-3.5 left-3.5 w-2.5 h-2.5 rounded-full z-20
                       bg-gradient-to-br from-yellow-300 via-brass to-yellow-700
                       shadow-[0_1px_3px_rgba(0,0,0,0.7)]
                       opacity-80 group-hover:opacity-100 transition-opacity" />

      {/* Text at bottom */}
      <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
        <p className="font-mono text-[0.6rem] text-brass/50 tracking-[0.12em] uppercase mb-1.5
                      group-hover:text-brass/70 transition-colors duration-300">
          {meal.meta}
        </p>
        <h3 className="font-display text-xl md:text-[1.35rem] font-bold text-parchment leading-tight">
          {meal.name}
        </h3>
        {/* Description — reveals on hover */}
        <p className="text-smoke/60 text-sm leading-relaxed mt-2
                      max-h-0 opacity-0 overflow-hidden
                      group-hover:max-h-14 group-hover:opacity-100
                      transition-all duration-500 ease-out">
          {meal.desc}
        </p>
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-brass/15 to-transparent
                      group-hover:via-ember/30 transition-all duration-500" />
    </motion.article>
  )
}

export default function MenuSection() {
  return (
    <section id="menu" className="py-28 md:py-36 relative overflow-hidden">
      {/* Food backdrop */}
      <img
        src="https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=1600&q=80"
        alt="" aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-[0.04] pointer-events-none select-none mix-blend-luminosity"
      />
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 relative z-10">

        {/* Header */}
        <motion.div
          className="flex flex-col items-center text-center mb-14 md:mb-20"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Wax stamp */}
          <motion.div
            className="w-[68px] h-[68px] rounded-full flex items-center justify-center
                        bg-gradient-to-br from-ember to-[#c04828] border-2 border-brass/50
                        font-display text-[0.6rem] font-bold text-parchment text-center
                        leading-tight uppercase tracking-wider
                        shadow-[0_4px_24px_rgba(232,90,53,0.3),inset_0_1px_3px_rgba(255,255,255,0.1)]
                        mb-6"
            initial={{ scale: 0, rotate: -30 }}
            whileInView={{ scale: 1, rotate: -8 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 180, damping: 11, delay: 0.15 }}
          >
            Week<br/>34
          </motion.div>
          <h2 className="font-display text-3xl md:text-[2.75rem] font-bold tracking-tight">This Week's Menu</h2>
        </motion.div>

        {/* Card grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 max-w-[420px] md:max-w-none mx-auto">
          {meals.map((m, i) => <RecipeCard key={m.id} meal={m} index={i} />)}
        </div>

        {/* Secondary CTA */}
        <motion.div
          className="text-center mt-16 md:mt-24"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <motion.a
            href="#"
            className="group inline-flex items-center gap-2.5 font-semibold text-[0.92rem]
                        text-parchment/80 border border-white/[0.07] bg-white/[0.02]
                        px-8 py-3.5 rounded-2xl backdrop-blur-sm
                        hover:border-brass/25 hover:bg-white/[0.04] transition-all duration-300"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            Start cooking this week
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-0.5 transition-transform">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
