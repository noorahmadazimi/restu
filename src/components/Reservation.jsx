import React, { useEffect, useMemo, useState } from 'react'
import { toast } from 'react-hot-toast'
import { getCurrentUser } from '../lib/auth'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/card'
import { Input } from './ui/input'
import { Button } from './ui/button'

function upsertBooking(newBooking) {
  try {
    const raw = localStorage.getItem('bookings')
    const list = raw ? JSON.parse(raw) : []
    list.push(newBooking)
    localStorage.setItem('bookings', JSON.stringify(list))
  } catch {}
}

function todayISO() {
  const d = new Date()
  const yyyy = d.getFullYear()
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd}`
}

export default function Reservation() {
  const user = useMemo(() => getCurrentUser(), [])

  const [fullName, setFullName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')
  const [phone, setPhone] = useState('')
  const [date, setDate] = useState(todayISO())
  const [time, setTime] = useState('19:00')
  const [guests, setGuests] = useState(2)
  const [table, setTable] = useState('standard')
  const [occasion, setOccasion] = useState('none')
  const [requests, setRequests] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    // Prefill last used phone
    try {
      const last = localStorage.getItem('reservation:lastPhone')
      if (last) setPhone(last)
    } catch {}
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!fullName || !email || !phone || !date || !time) {
      toast.error('Please complete all required fields')
      return
    }
    setSaving(true)
    try {
      const booking = {
        id: crypto?.randomUUID?.() || String(Date.now()),
        fullName,
        email,
        phone,
        date,
        time,
        guests: Number(guests),
        table,
        occasion,
        requests,
        createdAt: new Date().toISOString(),
      }
      upsertBooking(booking)
      try { localStorage.setItem('reservation:lastPhone', phone) } catch {}
      toast.success('Reservation confirmed! We look forward to hosting you.')
      // Clear some fields, keep name/email for convenience
      setPhone('')
      setRequests('')
    } catch (e) {
      toast.error('Failed to save reservation. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <section id="reservation" className="py-16 sm:py-20 bg-gradient-to-b from-white to-slate-50 dark:from-dark dark:to-[#0a1020]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          {/* Visual / Brand */}
          <div className="relative overflow-hidden rounded-2xl ring-1 ring-slate-200 dark:ring-slate-800 shadow-soft">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,var(--tw-gradient-stops))] from-primary/15 via-transparent to-transparent"/>
            <div className="p-6 sm:p-8 lg:p-10 relative z-10 h-full flex flex-col">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white font-extrabold text-2xl shadow-soft">R</span>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">Reserve Your Table</h3>
                  <p className="text-slate-600 dark:text-slate-400">Experience fine dining with comfort and style.</p>
                </div>
              </div>
              <div className="mt-6 sm:mt-8 rounded-xl overflow-hidden ring-1 ring-slate-200 dark:ring-slate-800">
                <img
                  src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1400&auto=format&fit=crop"
                  alt="Restaurant ambiance"
                  className="w-full h-56 sm:h-72 object-cover"
                  loading="lazy"
                />
              </div>
              <ul className="mt-6 grid grid-cols-2 gap-3 text-sm text-slate-700 dark:text-slate-300">
                <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-primary"/> Cozy ambiance</li>
                <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-primary"/> Premium service</li>
                <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-primary"/> Chef’s specials</li>
                <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-primary"/> Family friendly</li>
              </ul>
              <div className="mt-auto pt-6 text-xs text-slate-500 dark:text-slate-400">Open daily 10:00–23:00 • Downtown, Kabul</div>
            </div>
          </div>

          {/* Form */}
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Book a table</CardTitle>
              <CardDescription>Fill out the form and we’ll confirm your reservation shortly.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Full name</label>
                  <Input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Your full name" autoComplete="name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email</label>
                  <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Phone</label>
                  <Input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="070 000 0000" autoComplete="tel" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Date</label>
                  <Input type="date" value={date} min={todayISO()} onChange={(e) => setDate(e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Time</label>
                  <Input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Guests</label>
                  <select value={guests} onChange={(e) => setGuests(e.target.value)} className="w-full h-10 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 text-sm">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <option key={i+1} value={i + 1}>{i + 1}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Table preference</label>
                  <select value={table} onChange={(e) => setTable(e.target.value)} className="w-full h-10 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 text-sm">
                    <option value="standard">Standard</option>
                    <option value="window">By the window</option>
                    <option value="outdoor">Outdoor</option>
                    <option value="quiet">Quiet corner</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Occasion</label>
                  <select value={occasion} onChange={(e) => setOccasion(e.target.value)} className="w-full h-10 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 text-sm">
                    <option value="none">None</option>
                    <option value="birthday">Birthday</option>
                    <option value="anniversary">Anniversary</option>
                    <option value="business">Business</option>
                    <option value="date">Date</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Special requests</label>
                  <textarea value={requests} onChange={(e) => setRequests(e.target.value)} rows={4} placeholder="Allergies, high chair, celebration details, etc." className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm" />
                </div>

                <div className="sm:col-span-2">
                  <Button type="submit" disabled={saving} className="w-full">
                    {saving ? 'Booking…' : 'Confirm Reservation'}
                  </Button>
                  <p className="mt-2 text-center text-xs text-slate-500 dark:text-slate-400">By booking, you agree to our reservation policy.</p>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
