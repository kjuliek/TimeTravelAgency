import { Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Chatbot from './components/Chatbot'
import Home from './pages/Home'
import Destination from './pages/Destination'
import Quiz from './pages/Quiz'
import Booking from './pages/Booking'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/destinations/:slug" element={<Destination />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/reservation" element={<Booking />} />
        </Routes>
      </main>
      <Footer />
      <Chatbot />
    </div>
  )
}
