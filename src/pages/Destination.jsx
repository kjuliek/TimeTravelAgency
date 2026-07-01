import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import FadeIn from '../components/FadeIn'
import { getDestination } from '../data/destinations'

export default function Destination() {
  const { slug } = useParams()
  const destination = getDestination(slug)

  if (!destination) return <Navigate to="/" replace />

  return (
    <>
      <section className="relative h-[70vh] min-h-[420px] flex items-end overflow-hidden">
        <img
          src={destination.hero}
          alt={destination.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/20" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 max-w-6xl mx-auto px-6 pb-14 w-full"
        >
          <p className="uppercase tracking-[0.3em] text-gold text-xs mb-3">{destination.era}</p>
          <h1 className="font-display text-4xl md:text-6xl mb-3">{destination.name}</h1>
          <p className="text-white/70 text-lg">{destination.subtitle}</p>
        </motion.div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16 grid gap-12 md:grid-cols-3">
        <FadeIn className="md:col-span-2">
          <h2 className="font-display text-2xl mb-4">L'expérience</h2>
          <p className="text-white/70 leading-relaxed mb-10">{destination.description}</p>

          <h3 className="text-gold uppercase tracking-widest text-xs mb-4">Temps forts</h3>
          <ul className="space-y-3 mb-12">
            {destination.highlights.map((h) => (
              <li key={h} className="flex items-start gap-3 text-white/70">
                <span className="text-gold mt-1">✦</span>
                {h}
              </li>
            ))}
          </ul>

          <div className="grid sm:grid-cols-2 gap-4">
            {destination.gallery.map((src) => (
              <img
                key={src}
                src={src}
                alt=""
                loading="lazy"
                className="rounded-xl object-cover w-full h-64 border border-panel-border"
              />
            ))}
          </div>

          <video
            src={destination.clipVideo}
            controls
            muted
            loop
            playsInline
            className="w-full rounded-xl mt-6 border border-panel-border"
          />
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="rounded-2xl border border-panel-border bg-panel p-6 sticky top-24">
            <p className="text-white/50 text-sm mb-1">À partir de</p>
            <p className="font-display text-3xl text-gold mb-4">
              {destination.price.toLocaleString('fr-FR')} €
            </p>
            <p className="text-white/60 text-sm mb-6">{destination.duration}</p>
            <Link
              to={`/reservation?destination=${destination.slug}`}
              className="gold-gradient text-ink px-6 py-3 rounded-full font-medium hover:opacity-90 transition-opacity block text-center"
            >
              Réserver ce voyage
            </Link>
          </div>
        </FadeIn>
      </section>
    </>
  )
}
