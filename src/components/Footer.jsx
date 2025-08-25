import React from 'react'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-slate-600 dark:text-slate-300 text-center sm:text-left">
          <p>© <span>{new Date().getFullYear()}</span> RESTU. All rights reserved.</p>
          <p className="mt-1">Developed With ❤️ BY Noor Ahmad Azimi</p>
        </div>
        <div className="flex items-center gap-4 text-slate-600 dark:text-slate-300">
          <a href="#about" className="hover:text-primary dark:hover:text-primary">About</a>
          <a href="#menu" className="hover:text-primary dark:hover:text-primary">Menu</a>
          <a href="#contact" className="hover:text-primary dark:hover:text-primary">Contact</a>
        </div>
      </div>
    </footer>
  )
}
