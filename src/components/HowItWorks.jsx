import { motion } from 'framer-motion'

const steps = [
  { num: '01', title: 'Pick your six',        desc: 'Choose from a rotating chef menu every Sunday.' },
  { num: '02', title: 'Box arrives Tuesday',   desc: 'Pre-portioned, cold-packed, recyclable.' },
  { num: '03', title: 'Cook in under 30',      desc: 'Every recipe fits on one card, no app required.' },
]

export default function HowItWorks() {
  return (
    <section className="py-28 md:py-36 relative overflow-hidden">
      {/* Top separator */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-px bg-gradient-to-r from-transparent via-brass/15 to-transparent z-10" />

      {/* Food backdrop */}
      <img
        src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1600&q=80"
        alt="" aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-[0.04] pointer-events-none select-none mix-blend-luminosity"
      />

      <div className="max-w-[1100px] mx-auto px-5 md:px-8 relative z-10">
        <motion.h2
          className="font-display text-3xl md:text-[2.75rem] font-bold text-center tracking-tight mb-16 md:mb-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          How It Works
        </motion.h2>

        <div className="flex flex-col md:flex-row items-start md:items-stretch gap-8 md:gap-0">
          {steps.map((step, i) => (
            <div key={step.num} className="contents">
              <motion.div
                className="flex-1 text-center px-4 md:px-8 group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15, ease: [0.22, 0.61, 0.36, 1] }}
              >
                {/* Number badge with glow ring */}
                <div className="relative inline-flex items-center justify-center w-14 h-14 rounded-full mb-6">
                  {/* Glow */}
                  <div className="absolute inset-0 rounded-full bg-ember/[0.06] blur-lg scale-150 group-hover:bg-ember/[0.12] transition-all duration-500" />
                  <div className="relative w-14 h-14 rounded-full border border-brass/30 flex items-center justify-center
                                  group-hover:border-brass/60 transition-colors duration-500">
                    <span className="font-mono text-sm text-brass">{step.num}</span>
                  </div>
                </div>

                <h3 className="font-display text-xl md:text-[1.4rem] font-bold text-parchment mb-3">
                  {step.title}
                </h3>
                <p className="text-smoke/80 text-[0.92rem] leading-relaxed max-w-[260px] mx-auto">
                  {step.desc}
                </p>
              </motion.div>

              {/* Divider */}
              {i < steps.length - 1 && (
                <div className="flex-shrink-0 flex items-center justify-center self-center">
                  <div className="w-16 h-px md:w-px md:h-24 bg-gradient-to-r md:bg-gradient-to-b from-transparent via-brass/15 to-transparent" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
