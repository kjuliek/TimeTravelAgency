import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { quizQuestions } from '../data/quiz'
import { getDestination } from '../data/destinations'
import FadeIn from '../components/FadeIn'

export default function Quiz() {
  const [step, setStep] = useState(0)
  const [scores, setScores] = useState({})

  const answer = (slug) => {
    const next = { ...scores, [slug]: (scores[slug] || 0) + 1 }
    setScores(next)
    setStep((s) => s + 1)
  }

  const restart = () => {
    setScores({})
    setStep(0)
  }

  const finished = step >= quizQuestions.length
  const winnerSlug = finished
    ? Object.entries(scores).sort((a, b) => b[1] - a[1])[0]?.[0]
    : null
  const result = winnerSlug ? getDestination(winnerSlug) : null

  return (
    <section className="max-w-2xl mx-auto px-6 py-32 min-h-screen">
      <FadeIn className="text-center mb-12">
        <p className="uppercase tracking-[0.3em] text-gold text-xs mb-4">Recommandation</p>
        <h1 className="font-display text-3xl md:text-4xl">Quelle époque est faite pour vous ?</h1>
      </FadeIn>

      {!finished && (
        <div className="rounded-2xl border border-panel-border bg-panel p-8">
          <div className="flex gap-2 mb-8">
            {quizQuestions.map((_, i) => (
              <div
                key={i}
                className={`h-1 flex-1 rounded-full ${i <= step ? 'bg-gold' : 'bg-white/10'}`}
              />
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
            >
              <h2 className="font-display text-xl md:text-2xl mb-8">
                {quizQuestions[step].question}
              </h2>
              <div className="space-y-3">
                {quizQuestions[step].answers.map((a) => (
                  <button
                    key={a.label}
                    onClick={() => answer(a.slug)}
                    className="w-full text-left px-5 py-4 rounded-xl border border-panel-border hover:border-gold hover:bg-gold/5 transition-colors"
                  >
                    {a.label}
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {finished && result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-gold/40 bg-panel overflow-hidden"
        >
          <img src={result.hero} alt={result.name} className="w-full h-64 object-cover" />
          <div className="p-8">
            <p className="uppercase tracking-widest text-gold text-xs mb-2">
              Votre destination idéale
            </p>
            <h2 className="font-display text-3xl mb-4">
              {result.name} · {result.era}
            </h2>
            <p className="text-white/70 leading-relaxed mb-8">
              D'après vos réponses, vous êtes attiré·e par {result.mood === 'urbain' ? "l'élégance et l'effervescence des grandes villes" : result.mood === 'aventure' ? 'aventure, la nature et les mystères du passé' : 'innovation et le raffinement du futur'}.
              {' '}{result.tagline}. {result.description}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to={`/destinations/${result.slug}`}
                className="gold-gradient text-ink px-6 py-3 rounded-full font-medium hover:opacity-90 transition-opacity"
              >
                Découvrir {result.name}
              </Link>
              <button
                onClick={restart}
                className="border border-white/30 text-white px-6 py-3 rounded-full font-medium hover:border-gold hover:text-gold transition-colors"
              >
                Refaire le quiz
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </section>
  )
}
