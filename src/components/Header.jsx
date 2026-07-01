import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/#destinations', label: 'Destinations' },
  { to: '/quiz', label: 'Quiz' },
  { to: '/reservation', label: 'Réservation' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-ink/90 backdrop-blur border-b border-panel-border' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <Link to="/" className="font-display text-xl tracking-wide text-gold">
          TimeTravel <span className="text-white/80 font-sans text-sm align-top">Agency</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm">
          {links.map((l) => (
            <NavLink
              key={l.label}
              to={l.to}
              end={l.end}
              className="text-white/70 hover:text-gold transition-colors"
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/reservation"
            className="gold-gradient text-ink px-4 py-2 rounded-full text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Réserver
          </Link>
        </nav>

        <button
          className="md:hidden text-white/80 text-2xl leading-none"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {open && (
        <nav className="md:hidden flex flex-col gap-4 px-6 pb-6 bg-ink/95 backdrop-blur border-b border-panel-border">
          {links.map((l) => (
            <NavLink
              key={l.label}
              to={l.to}
              end={l.end}
              onClick={() => setOpen(false)}
              className="text-white/80 hover:text-gold transition-colors"
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/reservation"
            onClick={() => setOpen(false)}
            className="gold-gradient text-ink px-4 py-2 rounded-full text-sm font-medium text-center"
          >
            Réserver
          </Link>
        </nav>
      )}
    </header>
  )
}
