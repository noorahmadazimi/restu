import React, { useEffect, useState } from 'react'
import { Toaster } from 'react-hot-toast'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Menu from './components/Menu.jsx'
import Gallery from './components/Gallery.jsx'
import Testimonials from './components/Testimonials.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Auth from './components/Auth.jsx'
import { getCurrentUser } from './lib/auth'
import Profile from './components/Profile.jsx'
import Settings from './components/Settings.jsx'
import Reservation from './components/Reservation.jsx'

export default function App() {
  const [user, setUser] = useState(() => (typeof window !== 'undefined' ? getCurrentUser() : null))
  const [hash, setHash] = useState(() => (typeof window !== 'undefined' ? window.location.hash : ''))

  useEffect(() => {
    function onAuthChange(e) {
      setUser(e.detail || null)
    }
    window.addEventListener('auth:change', onAuthChange)
    const onHash = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHash)
    return () => {
      window.removeEventListener('auth:change', onAuthChange)
      window.removeEventListener('hashchange', onHash)
    }
  }, [])

  if (!user) {
    return (
      <>
        <Toaster position="top-right" />
        <Auth />
      </>
    )
  }

  // Route switch via hash
  const route = (hash || '').replace('#', '')

  return (
    <div className="min-h-screen bg-[hsl(var(--background))] text-[hsl(var(--foreground))]">
      <Toaster position="top-right" />
      <Navbar />
      <main>
        {route === 'profile' ? (
          <Profile />
        ) : route === 'settings' ? (
          <Settings />
        ) : (
          <>
            <Hero />
            <About />
            <Menu />
            <Reservation />
            <Gallery />
            <Testimonials />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </div>
  )
}
