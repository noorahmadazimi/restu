import React from 'react'

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img src="https://images.unsplash.com/photo-1541542684-4a9c8d5aa3b0?q=80&w=1974&auto=format&fit=crop" alt="Hero background" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-dark/60"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 sm:py-36">
        <div className="max-w-3xl text-white">
          <p className="uppercase tracking-widest text-amber-300 text-xs font-semibold mb-4">Welcome to RESTU</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-blue-400">Elevate your dining with modern flavors and timeless hospitality</h1>
          <p className="mt-6 text-lg text-slate-200 text-blue-400">Seasonal ingredients. Chef-crafted dishes. A warm ambiance for every occasion.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a href="#menu" className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-white font-semibold shadow-soft hover:bg-emerald-700">Explore Menu</a>
            <a href="#reservation" className="inline-flex items-center justify-center rounded-full bg-white/10 px-6 py-3 text-white font-semibold ring-1 ring-white/30 hover:bg-white/20">Book a Table</a>
          </div>
        </div>
      </div>
    </section>
  )
}
