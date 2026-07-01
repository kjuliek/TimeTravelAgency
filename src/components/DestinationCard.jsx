import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function DestinationCard({ destination, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: 'easeOut' }}
      whileHover={{ y: -8 }}
      className="group relative rounded-2xl overflow-hidden border border-panel-border bg-panel"
    >
      <Link to={`/destinations/${destination.slug}`}>
        <div className="relative h-80 overflow-hidden">
          <img
            src={destination.hero}
            alt={`${destination.name} ${destination.era}`}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />

          <div className="absolute top-4 right-4 text-xs tracking-widest uppercase text-gold border border-gold/40 rounded-full px-3 py-1 bg-ink/50 backdrop-blur">
            {destination.era}
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-6">
            <h3 className="font-display text-2xl text-white mb-1">{destination.name}</h3>
            <p className="text-gold text-sm mb-3">{destination.subtitle}</p>
            <p className="text-white/60 text-sm line-clamp-2">{destination.tagline}</p>
          </div>
        </div>

        <div className="flex items-center justify-between px-6 py-4">
          <span className="text-white/50 text-sm">{destination.duration}</span>
          <span className="text-gold font-medium">
            à partir de {destination.price.toLocaleString('fr-FR')} €
          </span>
        </div>
      </Link>
    </motion.div>
  )
}
