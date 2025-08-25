import React from 'react'

const items = [
  { name: 'Truffle Risotto', desc: 'Creamy arborio rice, parmesan, black truffle', price: 22 },
  { name: 'Herb Roasted Chicken', desc: 'Free-range chicken, rosemary jus, potatoes', price: 24 },
  { name: 'Seared Salmon', desc: 'Citrus glaze, charred broccolini, sesame', price: 26 },
  { name: 'Margherita Pizza', desc: 'San Marzano tomatoes, mozzarella, basil', price: 18 },
  { name: 'Filet Mignon', desc: 'Red wine reduction, asparagus, fingerlings', price: 34 },
  { name: 'Chocolate Lava Cake', desc: 'Molten center, vanilla bean ice cream', price: 12 }
]

export default function Menu() {
  return (
    <section id="menu" className="py-20 bg-white dark:bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">Our Signature Menu</h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300">A curated selection of favorites, prepared daily.</p>
          </div>
          <a href="#reservation" className="hidden sm:inline-flex rounded-full bg-primary text-white px-5 py-2 font-semibold shadow-soft hover:bg-emerald-700">Reserve</a>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {items.map((i) => (
            <div key={i.name} className="flex items-start justify-between gap-6 p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/30">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{i.name}</h3>
                <p className="text-slate-600 dark:text-slate-300">{i.desc}</p>
              </div>
              <span className="text-primary font-extrabold">${i.price}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
