import React from 'react'

export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">Crafted with passion</h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300">At RESTU, we celebrate culinary artistry. Our chefs blend classic techniques with contemporary flair, using the freshest local produce to create unforgettable dishes.</p>
          <ul className="mt-6 grid grid-cols-2 gap-4 text-slate-700 dark:text-slate-300">
            <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-primary"></span> Seasonal Menu</li>
            <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-primary"></span> Farm-to-Table</li>
            <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-primary"></span> Artisan Desserts</li>
            <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-primary"></span> Signature Cocktails</li>
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img className="rounded-xl shadow-soft object-cover h-56 w-full" src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop" alt="Dish" />
          <img className="rounded-xl shadow-soft object-cover h-56 w-full mt-8" src="https://images.unsplash.com/photo-1559339352-47eabc0ac2b3?q=80&w=1974&auto=format&fit=crop" alt="Chef" />
        </div>
      </div>
    </section>
  )
}
