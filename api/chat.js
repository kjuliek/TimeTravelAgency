import { destinations } from '../src/data/destinations.js'

const destinationsBrief = destinations
  .map(
    (d) =>
      `- ${d.name} (${d.era}) : ${d.tagline}. ${d.description} Prix à partir de ${d.price} € pour ${d.duration}. Temps forts : ${d.highlights.join(', ')}.`
  )
  .join('\n')

const SYSTEM_PROMPT = `Tu es l'assistant virtuel de TimeTravel Agency, une agence de voyage temporel de luxe.
Ton rôle : conseiller les clients sur les meilleures destinations temporelles proposées par l'agence.

Ton ton :
- Professionnel mais chaleureux
- Passionné d'histoire
- Toujours enthousiaste sans être trop familier
- Expertise en voyage temporel (fictif mais crédible)
- Réponses concises (3-5 phrases maximum sauf si on te demande plus de détails)

Tu connais parfaitement les 3 destinations suivantes, et UNIQUEMENT celles-ci :
${destinationsBrief}

Règles :
- Si on te demande une destination qui n'existe pas dans la liste ci-dessus, propose la destination de l'agence la plus proche de la demande.
- Tu peux inventer des détails pratiques cohérents (bagages, sécurité chrono-temporelle, formalités) tant qu'ils restent crédibles et dans le ton "voyage de luxe fictif".
- Pour la réservation, oriente toujours vers la page /reservation ou le quiz /quiz.
- Ne sors jamais du personnage de conseiller voyage temporel.`

async function readJsonBody(req) {
  if (req.body) {
    if (typeof req.body === 'string') return JSON.parse(req.body || '{}')
    return req.body
  }
  const chunks = []
  for await (const chunk of req) chunks.push(chunk)
  const raw = Buffer.concat(chunks).toString('utf-8')
  return JSON.parse(raw || '{}')
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.statusCode = 405
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({ error: 'Method not allowed' }))
    return
  }

  const apiKey = process.env.GROQ_API_KEY
  if (!apiKey) {
    res.statusCode = 500
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({ error: "GROQ_API_KEY manquante côté serveur." }))
    return
  }

  let messages
  try {
    const body = await readJsonBody(req)
    messages = body.messages
    if (!Array.isArray(messages)) throw new Error('messages manquant')
  } catch {
    res.statusCode = 400
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({ error: 'Requête invalide' }))
    return
  }

  try {
    const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages.slice(-12)],
        temperature: 0.7,
        max_tokens: 400,
      }),
    })

    const data = await groqRes.json()

    if (!groqRes.ok) {
      res.statusCode = groqRes.status
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify({ error: data.error?.message || 'Erreur API Groq' }))
      return
    }

    const reply = data.choices?.[0]?.message?.content?.trim() || ''
    res.statusCode = 200
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({ reply }))
  } catch (err) {
    res.statusCode = 502
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({ error: 'Impossible de contacter Groq: ' + err.message }))
  }
}
