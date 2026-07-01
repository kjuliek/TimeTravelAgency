import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const WELCOME = {
  role: 'assistant',
  content:
    "Bienvenue chez TimeTravel Agency ! Je suis votre conseiller en voyages temporels. Posez-moi vos questions sur Paris 1920, l'Égypte antique ou Tokyo 2100 — destinations, prix, conseils, tout ce que vous voulez savoir.",
}

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([WELCOME])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const scrollRef = useRef(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, loading])

  const send = async (e) => {
    e.preventDefault()
    const text = input.trim()
    if (!text || loading) return

    const nextMessages = [...messages, { role: 'user', content: text }]
    setMessages(nextMessages)
    setInput('')
    setError('')
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages
            .filter((m) => m !== WELCOME)
            .map(({ role, content }) => ({ role, content })),
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Erreur inconnue')
      setMessages((m) => [...m, { role: 'assistant', content: data.reply }])
    } catch (err) {
      setError("Le conseiller est momentanément indisponible. Réessayez dans un instant.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <motion.button
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 gold-gradient text-ink w-14 h-14 rounded-full shadow-xl flex items-center justify-center text-2xl"
        aria-label="Ouvrir le chat"
      >
        {open ? '✕' : '💬'}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-24 right-6 z-50 w-[92vw] max-w-sm h-[70vh] max-h-[560px] rounded-2xl border border-gold/30 bg-panel shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-panel-border bg-ink/60">
              <p className="font-display text-gold text-lg">Conseiller TimeTravel</p>
              <p className="text-white/50 text-xs">En ligne · répond en quelques secondes</p>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    m.role === 'user'
                      ? 'ml-auto bg-gold text-ink rounded-br-sm'
                      : 'mr-auto bg-ink border border-panel-border text-white/85 rounded-bl-sm'
                  }`}
                >
                  {m.content}
                </div>
              ))}
              {loading && (
                <div className="mr-auto bg-ink border border-panel-border text-white/50 text-sm px-4 py-2.5 rounded-2xl rounded-bl-sm">
                  Le conseiller réfléchit…
                </div>
              )}
              {error && <p className="text-red-400 text-xs text-center">{error}</p>}
            </div>

            <form onSubmit={send} className="p-3 border-t border-panel-border flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Posez-moi vos questions sur les voyages temporels..."
                className="flex-1 bg-ink border border-panel-border rounded-full px-4 py-2.5 text-sm focus:outline-none focus:border-gold"
              />
              <button
                type="submit"
                disabled={loading}
                className="gold-gradient text-ink w-10 h-10 rounded-full flex items-center justify-center disabled:opacity-50"
                aria-label="Envoyer"
              >
                ➤
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
