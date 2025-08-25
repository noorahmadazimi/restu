import React, { useMemo, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { getCurrentUser, setCurrentUser } from '../lib/auth'

export default function Settings() {
  const user = useMemo(() => getCurrentUser() || {}, [])

  // Account
  const [name, setName] = useState(user.name || '')
  const [email] = useState(user.email || '')
  const [savingAccount, setSavingAccount] = useState(false)
  const [accountMsg, setAccountMsg] = useState('')

  // Security (demo only)
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [savingSecurity, setSavingSecurity] = useState(false)
  const [securityMsg, setSecurityMsg] = useState('')

  // Preferences
  const [newsletter, setNewsletter] = useState(true)
  const [productUpdates, setProductUpdates] = useState(true)
  const [marketing, setMarketing] = useState(false)
  const [savingPrefs, setSavingPrefs] = useState(false)
  const [prefsMsg, setPrefsMsg] = useState('')

  const saveAccount = async (e) => {
    e.preventDefault()
    setSavingAccount(true)
    setAccountMsg('')
    try {
      const updated = { ...user, name: name || user.name }
      setCurrentUser(updated)
      setAccountMsg('Account saved')
    } catch {
      setAccountMsg('Failed to save account')
    } finally {
      setSavingAccount(false)
    }
  }

  const saveSecurity = async (e) => {
    e.preventDefault()
    setSavingSecurity(true)
    setSecurityMsg('')
    try {
      if (!currentPassword || !newPassword || !confirmPassword) throw new Error('Fill all password fields')
      if (newPassword !== confirmPassword) throw new Error('New passwords do not match')
      // Demo only: no real password change
      setSecurityMsg('Password updated (demo)')
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
    } catch (e) {
      setSecurityMsg(e.message || 'Failed to update password')
    } finally {
      setSavingSecurity(false)
    }
  }

  const savePrefs = async (e) => {
    e.preventDefault()
    setSavingPrefs(true)
    setPrefsMsg('')
    try {
      // Demo: pretend saved
      setPrefsMsg('Preferences saved')
    } catch {
      setPrefsMsg('Failed to save preferences')
    } finally {
      setSavingPrefs(false)
    }
  }

  return (
    <section className="py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Settings</h1>
          <p className="text-slate-600 dark:text-slate-400">Manage your account, security and preferences</p>
        </div>

        {/* Account */}
        <Card>
          <CardHeader>
            <CardTitle>Account</CardTitle>
            <CardDescription>Update your profile information</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={saveAccount} className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Full name</label>
                <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Email</label>
                <Input value={email} disabled />
              </div>
              {accountMsg && <p className="sm:col-span-2 text-sm text-emerald-600 dark:text-emerald-400">{accountMsg}</p>}
              <div className="sm:col-span-2">
                <Button type="submit" disabled={savingAccount}>{savingAccount ? 'Saving…' : 'Save changes'}</Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Security */}
        <Card>
          <CardHeader>
            <CardTitle>Security</CardTitle>
            <CardDescription>Change your password (demo only)</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={saveSecurity} className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Current password</label>
                <Input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} placeholder="••••••••" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">New password</label>
                <Input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="••••••••" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Confirm new password</label>
                <Input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="••••••••" />
              </div>
              {securityMsg && <p className="sm:col-span-2 text-sm text-emerald-600 dark:text-emerald-400">{securityMsg}</p>}
              <div className="sm:col-span-2">
                <Button type="submit" disabled={savingSecurity}>{savingSecurity ? 'Updating…' : 'Update password'}</Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Preferences */}
        <Card>
          <CardHeader>
            <CardTitle>Preferences</CardTitle>
            <CardDescription>Email notifications and marketing</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={savePrefs} className="space-y-4">
              <div className="flex items-start gap-3">
                <input id="pref-news" type="checkbox" className="mt-1 h-4 w-4 rounded border-slate-300 dark:border-slate-600 text-[hsl(var(--primary))] focus:ring-[hsl(var(--ring))]" checked={newsletter} onChange={(e) => setNewsletter(e.target.checked)} />
                <label htmlFor="pref-news" className="text-sm text-slate-700 dark:text-slate-300">
                  Receive our newsletter
                  <div className="text-xs text-slate-500 dark:text-slate-400">Occasional emails with tips and highlights</div>
                </label>
              </div>
              <div className="flex items-start gap-3">
                <input id="pref-updates" type="checkbox" className="mt-1 h-4 w-4 rounded border-slate-300 dark:border-slate-600 text-[hsl(var(--primary))] focus:ring-[hsl(var(--ring))]" checked={productUpdates} onChange={(e) => setProductUpdates(e.target.checked)} />
                <label htmlFor="pref-updates" className="text-sm text-slate-700 dark:text-slate-300">
                  Product updates
                  <div className="text-xs text-slate-500 dark:text-slate-400">Be the first to know about new features</div>
                </label>
              </div>
              <div className="flex items-start gap-3">
                <input id="pref-mkt" type="checkbox" className="mt-1 h-4 w-4 rounded border-slate-300 dark:border-slate-600 text-[hsl(var(--primary))] focus:ring-[hsl(var(--ring))]" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} />
                <label htmlFor="pref-mkt" className="text-sm text-slate-700 dark:text-slate-300">
                  Marketing emails
                  <div className="text-xs text-slate-500 dark:text-slate-400">Promotions and special offers</div>
                </label>
              </div>
              {prefsMsg && <p className="text-sm text-emerald-600 dark:text-emerald-400">{prefsMsg}</p>}
              <Button type="submit" disabled={savingPrefs}>{savingPrefs ? 'Saving…' : 'Save preferences'}</Button>
            </form>
          </CardContent>
        </Card>

        {/* Danger zone */}
        <Card>
          <CardHeader>
            <CardTitle>Danger zone</CardTitle>
            <CardDescription>Actions that can be destructive</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <div className="text-sm font-medium text-slate-900 dark:text-slate-100">Delete account</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">This is a demo; no real deletion will occur.</div>
              </div>
              <Button variant="outline">Delete account</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
