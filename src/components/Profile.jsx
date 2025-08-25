import React, { useMemo, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'
import { Button } from './ui/button'
import { getCurrentUser, setCurrentUser } from '../lib/auth'

export default function Profile() {
  const initial = useMemo(() => getCurrentUser() || {}, [])
  const [name, setName] = useState(initial.name || '')
  const [email] = useState(initial.email || '')
  const [photoURL, setPhotoURL] = useState(initial.photoURL || '')
  const [bio, setBio] = useState('')
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  const initials = (name || email || 'User').split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase()

  const onSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    setMessage('')
    try {
      const updated = { ...initial, name: name || initial.name, email, photoURL: photoURL || initial.photoURL }
      setCurrentUser(updated)
      setMessage('Profile updated successfully')
    } catch (e) {
      setMessage('Failed to update profile')
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-[280px,1fr]">
          {/* Sidebar Card */}
          <Card>
            <CardHeader>
              <CardTitle>Your Profile</CardTitle>
              <CardDescription>Manage your personal information</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center gap-4">
                <div className="relative">
                  {photoURL ? (
                    <img src={photoURL} alt={name} className="h-28 w-28 rounded-full object-cover ring-2 ring-[hsl(var(--primary))]" />
                  ) : (
                    <div className="h-28 w-28 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 grid place-items-center text-2xl font-bold ring-2 ring-[hsl(var(--primary))]">
                      {initials}
                    </div>
                  )}
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold text-slate-900 dark:text-slate-100">{name || 'Your name'}</div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">{email}</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Main Card */}
          <Card>
            <CardHeader>
              <CardTitle>Edit details</CardTitle>
              <CardDescription>Update your display info and avatar</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={onSave} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Full name</label>
                    <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Email</label>
                    <Input value={email} disabled />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Avatar URL</label>
                  <Input value={photoURL} onChange={(e) => setPhotoURL(e.target.value)} placeholder="https://..." />
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Tip: You can use DiceBear initials like https://api.dicebear.com/8.x/initials/svg?seed=Your%20Name</p>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Bio</label>
                  <Textarea rows={4} value={bio} onChange={(e) => setBio(e.target.value)} placeholder="A short bio..." />
                </div>
                {message && <p className="text-sm text-emerald-600 dark:text-emerald-400">{message}</p>}
                <div className="flex items-center gap-3">
                  <Button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save changes'}</Button>
                  <a href="#home" className="text-sm text-[hsl(var(--primary))] hover:underline">Back to Home</a>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
