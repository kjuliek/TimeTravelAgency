# TimeTravel Agency — Webapp Interactive

Webapp pour une agence de voyage temporel fictive, développée avec l'aide de l'IA générative (Claude Code).

**Réalisé par :** Julie (projet individuel)

**🌐 Webapp en ligne :** https://webapp-pink-ten.vercel.app

## 🛠️ Stack Technique

- **React 19** + **Vite** — SPA rapide, build optimisé
- **Tailwind CSS v4** — design system utilitaire (thème sombre / accents dorés)
- **Framer Motion** — animations (fade-in au scroll, hover, transitions de page)
- **React Router** — navigation entre les pages
- **Groq API** (modèle open source `llama-3.3-70b-versatile`) — chatbot conversationnel, via une fonction serverless qui protège la clé API
- **Hébergement :** Vercel

## ✨ Features

- **Page d'accueil** : hero vidéo, présentation de l'agence, CTA vers les destinations
- **Galerie de 3 destinations temporelles** (issues du projet TimeTravel précédent) :
  - Paris 1920 — Les Années Folles
  - Égypte antique — L'Âge des Pyramides
  - Tokyo 2100 — Mégapole futuriste
  - Chaque destination a sa propre page (description, temps forts, galerie photo/vidéo, prix)
- **Chatbot IA conversationnel** flottant, avec personnalité de conseiller voyage temporel, connecté à un vrai modèle open source (Llama 3.3 via Groq)
- **Quiz de recommandation** en 4 questions qui suggère la destination idéale selon les préférences du visiteur
- **Formulaire de réservation** avec sélection de destination, date, nombre de voyageurs et validation
- **Animations** : fade-in au scroll, hover sur les cards, transitions fluides (Framer Motion)
- **Responsive** mobile-first

## 🤖 IA utilisées (transparence)

- **Code** : généré et itéré avec Claude Code (Claude Sonnet 5, Anthropic)
- **Chatbot** : Groq API, modèle open source Meta Llama 3.3 70B (gratuit, quota généreux)
- **Visuels & vidéos** : générés lors du projet TimeTravel précédent (Runway Gen-4 Turbo pour les vidéos, Lucid Origin pour les images)

## 🚀 Installation locale

```bash
npm install
cp .env.example .env.local   # puis renseigner GROQ_API_KEY (clé gratuite sur console.groq.com)
npm run dev
```

L'app tourne sur `http://localhost:5173`. Le chatbot fonctionne aussi en local : une petite fonction de développement dans `vite.config.js` fait le pont vers `api/chat.js` (la même fonction qui sera déployée en serverless sur Vercel).

## 📁 Structure

```
src/
  components/   Header, Footer, Hero, DestinationCard, Chatbot, FadeIn
  pages/        Home, Destination, Quiz, Booking
  data/         destinations.js, quiz.js
api/
  chat.js       fonction serverless (proxy sécurisé vers l'API Groq)
public/media/   assets (images + vidéos) des 3 destinations
```

## 🔐 Sécurité

La clé API Groq n'est **jamais exposée côté client** : elle reste dans une variable d'environnement serveur (`GROQ_API_KEY`, sans préfixe `VITE_`) et n'est lue que par la fonction serverless `api/chat.js`.

## 📄 Licence

Projet pédagogique — M1 IA.
