import React from 'react'

const reviews = [
  { name: 'Amir', quote: 'Exquisite flavors and a lovely atmosphere. A perfect evening!', rating: 5 },
  { name: 'Layla', quote: 'The service was impeccable and the dessert divine.', rating: 5 },
  { name: 'Omid', quote: 'Beautiful presentation and well-balanced dishes. Highly recommend!', rating: 4 },
]

function Stars({ n }) {
  return (
    <div className="text-amber-400">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i}>{i < n ? '★' : '☆'}</span>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-white dark:bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 mb-8">What guests say</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div key={r.name} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/30 p-6">
              <Stars n={r.rating} />
              <p className="mt-3 text-slate-700 dark:text-slate-300">“{r.quote}”</p>
              <p className="mt-4 font-semibold text-slate-900 dark:text-slate-100">— {r.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
