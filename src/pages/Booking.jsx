import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { destinations } from '../data/destinations'
import FadeIn from '../components/FadeIn'

const emptyForm = { name: '', email: '', destination: '', date: '', travelers: 1 }

export default function Booking() {
  const [params] = useSearchParams()
  const preselected = params.get('destination') || ''
  const [form, setForm] = useState({ ...emptyForm, destination: preselected })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Votre nom est requis.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Email invalide.'
    if (!form.destination) errs.destination = 'Choisissez une destination.'
    if (!form.date) errs.date = 'Choisissez une date de départ.'
    else if (new Date(form.date) < new Date().setHours(0, 0, 0, 0))
      errs.date = 'La date doit être future (le passé, on connaît déjà).'
    if (form.travelers < 1 || form.travelers > 12) errs.travelers = 'Entre 1 et 12 voyageurs.'
    return errs
  }

  const submit = (e) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length === 0) setSubmitted(true)
  }

  const selected = destinations.find((d) => d.slug === form.destination)

  if (submitted && selected) {
    return (
      <section className="max-w-xl mx-auto px-6 py-32 min-h-screen text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl border border-gold/40 bg-panel p-10"
        >
          <p className="text-gold text-4xl mb-4">✦</p>
          <h1 className="font-display text-2xl md:text-3xl mb-4">Réservation confirmée</h1>
          <p className="text-white/70 mb-8">
            Merci {form.name}, votre voyage vers <strong className="text-gold">{selected.name} · {selected.era}</strong> le{' '}
            {new Date(form.date).toLocaleDateString('fr-FR')} pour {form.travelers} voyageur(s) a bien été enregistré.
            Un email de confirmation fictif a été envoyé à {form.email}.
          </p>
          <button
            onClick={() => {
              setForm(emptyForm)
              setSubmitted(false)
            }}
            className="gold-gradient text-ink px-6 py-3 rounded-full font-medium hover:opacity-90 transition-opacity"
          >
            Réserver un autre voyage
          </button>
        </motion.div>
      </section>
    )
  }

  return (
    <section className="max-w-2xl mx-auto px-6 py-32 min-h-screen">
      <FadeIn className="text-center mb-12">
        <p className="uppercase tracking-[0.3em] text-gold text-xs mb-4">Réservation</p>
        <h1 className="font-display text-3xl md:text-4xl">Planifiez votre voyage temporel</h1>
      </FadeIn>

      <FadeIn delay={0.1}>
        <form onSubmit={submit} className="rounded-2xl border border-panel-border bg-panel p-8 space-y-6">
          <div>
            <label className="block text-sm text-white/70 mb-2">Nom complet</label>
            <input
              value={form.name}
              onChange={update('name')}
              className="w-full bg-ink border border-panel-border rounded-lg px-4 py-3 focus:outline-none focus:border-gold"
              placeholder="Marie Dupont"
            />
            {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm text-white/70 mb-2">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={update('email')}
              className="w-full bg-ink border border-panel-border rounded-lg px-4 py-3 focus:outline-none focus:border-gold"
              placeholder="marie@example.com"
            />
            {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-sm text-white/70 mb-2">Destination</label>
            <select
              value={form.destination}
              onChange={update('destination')}
              className="w-full bg-ink border border-panel-border rounded-lg px-4 py-3 focus:outline-none focus:border-gold"
            >
              <option value="">Sélectionnez une époque…</option>
              {destinations.map((d) => (
                <option key={d.slug} value={d.slug}>
                  {d.name} · {d.era} — {d.price.toLocaleString('fr-FR')} €
                </option>
              ))}
            </select>
            {errors.destination && <p className="text-red-400 text-xs mt-1">{errors.destination}</p>}
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm text-white/70 mb-2">Date de départ</label>
              <input
                type="date"
                value={form.date}
                onChange={update('date')}
                className="w-full bg-ink border border-panel-border rounded-lg px-4 py-3 focus:outline-none focus:border-gold"
              />
              {errors.date && <p className="text-red-400 text-xs mt-1">{errors.date}</p>}
            </div>

            <div>
              <label className="block text-sm text-white/70 mb-2">Voyageurs</label>
              <input
                type="number"
                min={1}
                max={12}
                value={form.travelers}
                onChange={update('travelers')}
                className="w-full bg-ink border border-panel-border rounded-lg px-4 py-3 focus:outline-none focus:border-gold"
              />
              {errors.travelers && <p className="text-red-400 text-xs mt-1">{errors.travelers}</p>}
            </div>
          </div>

          {selected && (
            <p className="text-white/50 text-sm">
              Estimation : {(selected.price * form.travelers).toLocaleString('fr-FR')} € pour {form.travelers} voyageur(s)
            </p>
          )}

          <button
            type="submit"
            className="gold-gradient text-ink px-6 py-3 rounded-full font-medium hover:opacity-90 transition-opacity w-full"
          >
            Confirmer la réservation
          </button>
        </form>
      </FadeIn>
    </section>
  )
}
