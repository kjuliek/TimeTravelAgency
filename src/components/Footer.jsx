import { Link } from 'react-router-dom'
import { destinations } from '../data/destinations'

export default function Footer() {
  return (
    <footer className="border-t border-panel-border bg-panel/40 mt-24">
      <div className="max-w-6xl mx-auto px-6 py-12 grid gap-10 md:grid-cols-3 text-sm">
        <div>
          <div className="font-display text-xl text-gold mb-3">TimeTravel Agency</div>
          <p className="text-white/60 leading-relaxed">
            L'agence de voyage temporel de luxe. Traversez les siècles en toute élégance,
            sécurité et raffinement.
          </p>
        </div>

        <div>
          <div className="text-white/80 font-medium mb-3">Destinations</div>
          <ul className="space-y-2">
            {destinations.map((d) => (
              <li key={d.slug}>
                <Link to={`/destinations/${d.slug}`} className="text-white/60 hover:text-gold transition-colors">
                  {d.name} · {d.era}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-white/80 font-medium mb-3">Agence</div>
          <ul className="space-y-2 text-white/60">
            <li><Link to="/quiz" className="hover:text-gold transition-colors">Trouver ma destination</Link></li>
            <li><Link to="/reservation" className="hover:text-gold transition-colors">Réserver un voyage</Link></li>
            <li>contact@timetravel-agency.fake</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-panel-border text-center text-white/40 text-xs py-6">
        © 2026 TimeTravel Agency — Projet pédagogique M1 IA. Aucun voyage temporel réel n'a été effectué.
      </div>
    </footer>
  )
}
