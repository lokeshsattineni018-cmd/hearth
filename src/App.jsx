import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Hero from './components/Hero'
import MenuSection from './components/MenuSection'
import HowItWorks from './components/HowItWorks'
import Footer from './components/Footer'

export default function App() {
  const [showEgg, setShowEgg] = useState(false)

  useEffect(() => {
    const K = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]
    let i = 0
    const h = (e) => {
      if (e.keyCode === K[i]) { i++; if (i === K.length) { setShowEgg(true); setTimeout(() => setShowEgg(false), 4000); i = 0 } } else { i = 0 }
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [])

  return (
    <div className="min-h-screen bg-charcoal text-parchment font-body relative">
      {/* Living gradient mesh background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div
          className="absolute top-[15%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full bg-ember/[0.06] blur-[180px]"
          animate={{ x: [0, 50, -40, 0], y: [0, -30, 20, 0], scale: [1, 1.15, 0.9, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-[45%] left-[15%] w-[500px] h-[500px] rounded-full bg-brass/[0.04] blur-[160px]"
          animate={{ x: [0, -40, 30, 0], y: [0, 25, -20, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-[65%] right-[10%] w-[350px] h-[350px] rounded-full bg-sage/[0.035] blur-[130px]"
          animate={{ x: [0, 25, -20, 0], y: [0, -25, 15, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="relative z-10">
        <Hero />
        <MenuSection />
        <HowItWorks />
        <Footer />
      </div>

      {/* Easter egg */}
      <AnimatePresence>
        {showEgg && (
          <motion.div
            className="fixed bottom-8 left-1/2 z-50 font-mono text-sm
                       bg-charcoal-2/95 backdrop-blur-2xl text-parchment px-7 py-3.5
                       rounded-2xl border border-brass/25 shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
            initial={{ opacity: 0, y: 20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 20, x: '-50%' }}
          >
            🔥 You found the pantry. Chef's secret: there's always extra butter.
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
