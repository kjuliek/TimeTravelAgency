import Hero from '../components/Hero'
import FadeIn from '../components/FadeIn'
import DestinationCard from '../components/DestinationCard'
import { destinations } from '../data/destinations'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <>
      <Hero />

      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <FadeIn>
          <p className="uppercase tracking-[0.3em] text-gold text-xs mb-4">Notre agence</p>
          <h2 className="font-display text-3xl md:text-4xl mb-6">
            Voyager n'a jamais été aussi intemporel
          </h2>
          <p className="text-white/60 leading-relaxed">
            Depuis plus de 20 ans (et quelques siècles), TimeTravel Agency conçoit des
            expériences sur mesure à travers les époques les plus fascinantes de
            l'humanité. Sécurité chrono-certifiée, guides experts et confort inégalé :
            chaque voyage est pensé comme une œuvre, pas comme un simple déplacement.
          </p>
        </FadeIn>
      </section>

      <section id="destinations" className="max-w-6xl mx-auto px-6 pb-24 scroll-mt-24">
        <FadeIn className="text-center mb-12">
          <p className="uppercase tracking-[0.3em] text-gold text-xs mb-4">Nos époques</p>
          <h2 className="font-display text-3xl md:text-4xl">Trois destinations, une éternité</h2>
        </FadeIn>

        <div className="grid gap-8 md:grid-cols-3">
          {destinations.map((d, i) => (
            <DestinationCard key={d.slug} destination={d} index={i} />
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 pb-24 text-center">
        <FadeIn className="rounded-2xl border border-panel-border bg-panel px-8 py-14">
          <h2 className="font-display text-2xl md:text-3xl mb-4">
            Vous hésitez encore sur votre époque ?
          </h2>
          <p className="text-white/60 mb-8">
            Répondez à notre quiz en 4 questions et laissez-nous vous recommander le
            voyage temporel le plus adapté à vos envies.
          </p>
          <Link
            to="/quiz"
            className="gold-gradient text-ink px-7 py-3 rounded-full font-medium hover:opacity-90 transition-opacity inline-block"
          >
            Faire le quiz
          </Link>
        </FadeIn>
      </section>
    </>
  )
}
