import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[640px] flex items-center justify-center overflow-hidden">
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/media/paris/bg.mp4"
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/50 to-ink" />

      <div className="relative z-10 text-center px-6 max-w-3xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="uppercase tracking-[0.3em] text-gold text-xs md:text-sm mb-6"
        >
          Voyages temporels de luxe
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-display text-4xl md:text-6xl leading-tight mb-6"
        >
          L'Histoire vous attend.
          <br />
          <span className="text-gold">Le temps, lui, vous obéit.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-white/70 text-base md:text-lg mb-10"
        >
          Paris 1920, l'Égypte antique, Tokyo 2100 — trois époques, une seule agence
          capable de vous y conduire en toute élégance.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#destinations"
            className="gold-gradient text-ink px-7 py-3 rounded-full font-medium hover:opacity-90 transition-opacity"
          >
            Découvrir les destinations
          </a>
          <Link
            to="/quiz"
            className="border border-white/30 text-white px-7 py-3 rounded-full font-medium hover:border-gold hover:text-gold transition-colors"
          >
            Trouver mon époque idéale
          </Link>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 text-xs tracking-widest z-10"
      >
        SCROLL
      </motion.div>
    </section>
  )
}
