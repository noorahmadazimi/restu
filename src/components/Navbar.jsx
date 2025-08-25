import React, { useEffect, useState } from 'react'
import { getCurrentUser, setCurrentUser, logout as authLogout } from '../lib/auth'

const links = [
  { href: '#about', label: 'About' },
  { href: '#menu', label: 'Menu' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#testimonials', label: 'Reviews' },
  { href: '#contact', label: 'Contact' }
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState('light')
  const [user, setUser] = useState(null)
  const [profileOpen, setProfileOpen] = useState(false)

  // Initialize theme from localStorage or system preference
  useEffect(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem('theme') : null
    const preferred = stored ?? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    setTheme(preferred)
    document.documentElement.classList.toggle('dark', preferred === 'dark')
    // Load user once on mount
    const u = getCurrentUser()
    setUser(u)
  }, [])

  // Apply theme changes and persist
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try { localStorage.setItem('theme', theme) } catch {}
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  const handleLogout = () => {
    authLogout()
    setUser(null)
    setProfileOpen(false)
  }

  const handleDemoSignin = () => {
    const demo = {
      id: 'demo-1',
      name: 'Noor Ahmad Azimi',
      email: 'noor@example.com',
      photoURL: 'https://api.dicebear.com/8.x/initials/svg?seed=Noor%20Azimi&backgroundType=gradientLinear'
    }
    setCurrentUser(demo)
    setUser(demo)
  }

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-dark/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 supports-[backdrop-filter]:dark:bg-dark/60 shadow">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <a href="#home" className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white font-bold shadow-soft">R</span>
            <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-slate-100">RESTU</span>
          </a>

          <div className="hidden md:flex items-center gap-3 sm:gap-6">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors">{l.label}</a>
            ))}
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="inline-flex items-center justify-center rounded-full ring-1 ring-slate-200 dark:ring-slate-700 p-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
            >
              {theme === 'dark' ? (
                // Sun icon
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z"/>
                  <path fillRule="evenodd" d="M12 2.25a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75Zm0 17.25a.75.75 0 0 1 .75.75V22a.75.75 0 0 1-1.5 0v-1.5a.75.75 0 0 1 .75-.75Zm9-9a.75.75 0 0 1-.75.75h-1.5a.75.75 0 0 1 0-1.5H20.25a.75.75 0 0 1 .75.75ZM6 12a.75.75 0 0 1-.75.75H3.75a.75.75 0 0 1 0-1.5H5.25A.75.75 0 0 1 6 12Zm11.78-6.53a.75.75 0 0 1 0 1.06l-1.06 1.06a.75.75 0 0 1-1.06-1.06l1.06-1.06a.75.75 0 0 1 1.06 0Zm-9.44 9.44a.75.75 0 0 1 0 1.06L7.28 17.03a.75.75 0 0 1-1.06-1.06l1.06-1.06a.75.75 0 0 1 1.06 0Zm11.5 1.59a.75.75 0 0 1-1.06 0l-1.06-1.06a.75.75 0 0 1 1.06-1.06l1.06 1.06a.75.75 0 0 1 0 1.06ZM6.78 6.47a.75.75 0 0 1-1.06 0L4.66 5.41A.75.75 0 0 1 5.72 4.35l1.06 1.06a.75.75 0 0 1 0 1.06Z" clipRule="evenodd"/>
                </svg>
              ) : (
                // Moon icon
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M21.752 15.002A9.718 9.718 0 0 1 12 21.75 9.75 9.75 0 0 1 8.5 2.783a.75.75 0 0 1 .967.967 8.25 8.25 0 1 0 11.238 11.238.75.75 0 0 1 1.047 1.014Z"/>
                </svg>
              )}
            </button>
            <a href="#reservation" className="rounded-full bg-primary text-white px-4 py-2 text-sm font-semibold hover:bg-emerald-700 transition-colors shadow-soft">Reserve</a>

            {/* Profile / Auth */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen((v) => !v)}
                  className="inline-flex items-center justify-center rounded-full ring-1 ring-slate-200 dark:ring-slate-700 p-0.5 hover:bg-slate-100 dark:hover:bg-white/10"
                  aria-label="Open profile menu"
                >
                  {user.photoURL ? (
                    <img src={user.photoURL} alt={user.name} className="h-9 w-9 rounded-full object-cover" />
                  ) : (
                    <div className="h-9 w-9 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 grid place-items-center text-sm font-semibold">
                      {user.name?.[0] ?? 'U'}
                    </div>
                  )}
                </button>
                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-48 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-dark shadow-soft overflow-hidden">
                    <div className="px-3 py-2 text-xs text-slate-500 dark:text-slate-400">Signed in as
                      <div className="truncate text-slate-700 dark:text-slate-200 text-sm">{user.email}</div>
                    </div>
                    <div className="py-1">
                      <a href="#profile" className="block px-3 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/10">Profile</a>
                      <a href="#settings" className="block px-3 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/10">Settings</a>
                      <button onClick={handleLogout} className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10">Logout</button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button onClick={handleDemoSignin} className="rounded-full ring-1 ring-slate-200 dark:ring-slate-700 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10">Sign in</button>
            )}
          </div>

          <button className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
        </div>
      </nav>
      {open && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-dark">
          <div className="px-4 py-3 space-y-2">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="block py-2 text-slate-700 dark:text-slate-300 font-medium" onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
            <div className="flex items-center justify-between py-2">
              <button
                onClick={toggleTheme}
                aria-label="Toggle dark mode"
                className="inline-flex items-center gap-2 rounded-full ring-1 ring-slate-200 dark:ring-slate-700 px-3 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
              >
                {theme === 'dark' ? (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z"/>
                      <path fillRule="evenodd" d="M12 2.25a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75Zm0 17.25a.75.75 0 0 1 .75.75V22a.75.75 0 0 1-1.5 0v-1.5a.75.75 0 0 1 .75-.75Zm9-9a.75.75 0 0 1-.75.75h-1.5a.75.75 0 0 1 0-1.5H20.25a.75.75 0 0 1 .75.75ZM6 12a.75.75 0 0 1-.75.75H3.75a.75.75 0 0 1 0-1.5H5.25A.75.75 0 0 1 6 12Zm11.78-6.53a.75.75 0 0 1 0 1.06l-1.06 1.06a.75.75 0 0 1-1.06-1.06l1.06-1.06a.75.75 0 0 1 1.06 0Zm-9.44 9.44a.75.75 0 0 1 0 1.06L7.28 17.03a.75.75 0 0 1-1.06-1.06l1.06-1.06a.75.75 0 0 1 1.06 0Zm11.5 1.59a.75.75 0 0 1-1.06 0l-1.06-1.06a.75.75 0 0 1 1.06-1.06l1.06 1.06a.75.75 0 0 1 0 1.06ZM6.78 6.47a.75.75 0 0 1-1.06 0L4.66 5.41A.75.75 0 0 1 5.72 4.35l1.06 1.06a.75.75 0 0 1 0 1.06Z" clipRule="evenodd"/>
                    </svg>
                    <span className="font-medium">Light mode</span>
                  </>
                ) : (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M21.752 15.002A9.718 9.718 0 0 1 12 21.75 9.75 9.75 0 0 1 8.5 2.783a.75.75 0 0 1 .967.967 8.25 8.25 0 1 0 11.238 11.238.75.75 0 0 1 1.047 1.014Z"/>
                    </svg>
                    <span className="font-medium">Dark mode</span>
                  </>
                )}
              </button>
              <a href="#reservation" className="inline-block rounded-full bg-primary text-white px-4 py-2 text-sm font-semibold">Reserve</a>
            </div>

            {/* Mobile profile/auth */}
            {user ? (
              <div className="mt-2 border-t border-slate-200 dark:border-slate-800 pt-3">
                <div className="flex items-center gap-3">
                  {user.photoURL ? (
                    <img src={user.photoURL} alt={user.name} className="h-9 w-9 rounded-full object-cover" />
                  ) : (
                    <div className="h-9 w-9 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 grid place-items-center text-sm font-semibold">
                      {user.name?.[0] ?? 'U'}
                    </div>
                  )}
                  <div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">{user.name}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{user.email}</div>
                  </div>
                </div>
                <div className="mt-2">
                  <a href="#profile" className="block px-2 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/10 rounded-md">Profile</a>
                  <a href="#settings" className="block px-2 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/10 rounded-md">Settings</a>
                  <button onClick={handleLogout} className="w-full text-left px-2 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-md">Logout</button>
                </div>
              </div>
            ) : (
              <button onClick={handleDemoSignin} className="mt-2 inline-flex items-center justify-center rounded-full ring-1 ring-slate-200 dark:ring-slate-700 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10">Sign in</button>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
