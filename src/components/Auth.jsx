import React, { useEffect, useState } from 'react'
import { toast } from 'react-hot-toast'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { setCurrentUser } from '../lib/auth'
import { signInWithGoogle, signInWithApple, handleRedirectResultIfAny } from '../lib/firebase'

export default function Auth() {
  const [mode, setMode] = useState(() => {
    try { return localStorage.getItem('auth:mode') || 'login' } catch { return 'login' }
  }) // 'login' | 'signup'
  const [name, setName] = useState(() => {
    try { return localStorage.getItem('auth:name') || '' } catch { return '' }
  })
  const [email, setEmail] = useState(() => {
    try { return localStorage.getItem('auth:email') || '' } catch { return '' }
  })
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    try { localStorage.setItem('auth:mode', mode) } catch {}
  }, [mode])

  // Handle redirect sign-in (Apple fallback) once on mount
  useEffect(() => {
    (async () => {
      try {
        const u = await handleRedirectResultIfAny()
        if (u) {
          setCurrentUser(u)
          toast.success('Signed in successfully')
        }
      } catch (e) {
        // ignore
      }
    })()
  }, [])

  const switchMode = (next) => {
    setMode(next)
    if (next === 'signup') {
      // Clear form when switching to Sign Up
      setName('')
      setEmail('')
      setPassword('')
      setError('')
    }
  }

  const onGoogle = async () => {
    setLoading(true)
    try {
      const u = await signInWithGoogle()
      if (u) {
        setCurrentUser(u)
        try { toast.success('Signed in with Google') } catch {}
      }
    } catch (e) {
      try { toast.error(e?.message || 'Google sign-in failed') } catch {}
    } finally {
      setLoading(false)
    }
  }

  const onApple = async () => {
    setLoading(true)
    try {
      const u = await signInWithApple()
      // If popup worked, user is returned; if redirect, u is null and flow continues after redirect
      if (u) {
        setCurrentUser(u)
        try { toast.success('Signed in with Apple') } catch {}
      }
    } catch (e) {
      try { toast.error(e?.message || 'Apple sign-in failed') } catch {}
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // Basic validation
      if (!email || !password || (mode === 'signup' && !name)) {
        throw new Error('Please fill out all required fields.')
      }

      if (mode === 'signup') {
        // Save credentials to localStorage
        try {
          localStorage.setItem('cred:name', name)
          localStorage.setItem('cred:email', email)
          localStorage.setItem('cred:password', password)
          localStorage.setItem('auth:name', name) // keep existing keys for convenience
          localStorage.setItem('auth:email', email)
        } catch {}

        const user = {
          id: crypto?.randomUUID?.() || String(Date.now()),
          name,
          email,
          photoURL: `https://api.dicebear.com/8.x/initials/svg?seed=${encodeURIComponent(name)}&backgroundType=gradientLinear`
        }
        setCurrentUser(user)
        try { toast.success('Account created') } catch {}
      } else {
        // Login: validate against stored credentials
        let storedEmail = '', storedPass = ''
        try {
          storedEmail = localStorage.getItem('cred:email') || ''
          storedPass = localStorage.getItem('cred:password') || ''
        } catch {}
        if (email === storedEmail && password === storedPass) {
          const storedName = (() => { try { return localStorage.getItem('cred:name') || '' } catch { return '' } })()
          const user = {
            id: crypto?.randomUUID?.() || String(Date.now()),
            name: storedName || email.split('@')[0],
            email,
            photoURL: `https://api.dicebear.com/8.x/initials/svg?seed=${encodeURIComponent(storedName || email)}&backgroundType=gradientLinear`
          }
          setCurrentUser(user)
          setPassword('')
        } else {
          try { toast.error('Incorrect email or password. Please try again.') } catch {}
          throw new Error('Incorrect email or password. Please try again.')
        }
      }

      // Keep convenience values
      try {
        localStorage.setItem('auth:name', name)
        localStorage.setItem('auth:email', email)
      } catch {}
      // Clear sensitive field after successful action
      setPassword('')
      try { if (mode === 'login') toast.success('Welcome back') } catch {}
    } catch (e) {
      setError(e.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-[hsl(var(--background))] text-[hsl(var(--foreground))]">
      <div className="w-full max-w-md">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>{mode === 'login' ? 'Welcome back' : 'Create your account'}</CardTitle>
                <CardDescription>
                  {mode === 'login' ? 'Log in to continue to RESTU' : 'Sign up to start your journey'}
                </CardDescription>
              </div>
              <div className="inline-flex rounded-full ring-1 ring-slate-200 dark:ring-slate-700 p-1">
                <button
                  onClick={() => switchMode('login')}
                  className={`px-3 py-1.5 text-sm rounded-full ${mode === 'login' ? 'bg-primary text-white' : 'text-slate-600 dark:text-slate-300'}`}
                >Log In</button>
                <button
                  onClick={() => switchMode('signup')}
                  className={`px-3 py-1.5 text-sm rounded-full ${mode === 'signup' ? 'bg-primary text-white' : 'text-slate-600 dark:text-slate-300'}`}
                >Sign Up</button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <form key={mode} onSubmit={handleSubmit} className="space-y-4 animate-fade-in">
              {mode === 'signup' && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Full name</label>
                  <Input name="name" value={name} onChange={(e) => { setName(e.target.value); try{localStorage.setItem('auth:name', e.target.value)}catch{}}} placeholder="Your name" autoComplete="name" />
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email</label>
                <Input name="email" type="email" value={email} onChange={(e) => { setEmail(e.target.value); try{localStorage.setItem('auth:email', e.target.value)}catch{}}} placeholder="you@example.com" autoComplete="email" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Password</label>
                <Input name="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />
              </div>

              {error && (
                <p className="text-sm text-red-600">{error}</p>
              )}

              <Button type="submit" disabled={loading} className="w-full">
                {loading ? 'Please wait…' : (mode === 'login' ? 'Log In' : 'Create Account')}
              </Button>

              <div className="relative py-2">
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="w-full border-t border-slate-200 dark:border-slate-700" />
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-[hsl(var(--background))] px-3 text-xs text-slate-500 dark:text-slate-400">or continue with</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Button type="button" variant="outline" disabled={loading} onClick={onGoogle} className="w-full">
                  <span className="inline-flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="h-4 w-4"><path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12 s5.373-12,12-12c3.059,0,5.842,1.152,7.961,3.039l5.657-5.657C33.64,6.053,29.083,4,24,4C12.955,4,4,12.955,4,24 s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,16.108,18.961,13,24,13c3.059,0,5.842,1.152,7.961,3.039l5.657-5.657 C33.64,6.053,29.083,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/><path fill="#4CAF50" d="M24,44c4.99,0,9.58-1.92,13.05-5.07l-6.03-4.99C29.11,35.64,26.68,36,24,36c-5.202,0-9.619-3.317-11.283-7.953 l-6.561,5.047C9.463,39.556,16.18,44,24,44z"/><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.236-2.231,4.166-4.097,5.571c0.001-0.001,0.002-0.001,0.003-0.002 l6.03,4.99C36.982,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/></svg>
                    Google
                  </span>
                </Button>
                <Button type="button" variant="outline" disabled={loading} onClick={onApple} className="w-full">
                  <span className="inline-flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4 fill-current"><path d="M16.365 1.43c0 1.14-.454 2.2-1.193 3.04-.767.87-2.02 1.53-3.217 1.44-.143-1.08.42-2.23 1.15-3.02.787-.85 2.15-1.46 3.26-1.46zM20.5 17.29c-.62 1.42-.92 2.06-1.72 3.32-1.12 1.69-2.69 3.8-4.63 3.81-1.73.02-2.18-1.13-4.55-1.13-2.36 0-2.86 1.11-4.58 1.15-1.94.04-3.42-1.83-4.56-3.51-3.13-4.52-3.47-9.82-1.54-12.6 1.38-2 3.57-3.17 5.63-3.17 2.09 0 3.41 1.07 5.14 1.07 1.69 0 2.72-1.07 5.13-1.07 1.78 0 3.66.97 4.97 2.64-4.36 2.39-3.66 8.61.71 10.59z"/></svg>
                    Apple
                  </span>
                </Button>
              </div>

              <p className="text-center text-sm text-slate-600 dark:text-slate-400">
                {mode === 'login' ? (
                  <>Don't have an account?{' '}
                    <button type="button" onClick={() => switchMode('signup')} className="text-primary font-semibold">Sign up</button>
                  </>
                ) : (
                  <>Already have an account?{' '}
                    <button type="button" onClick={() => setMode('login')} className="text-primary font-semibold">Log in</button>
                  </>
                )}
              </p>
            </form>
          </CardContent>
        </Card>
        <p className="mt-4 text-center text-xs text-slate-600 dark:text-slate-400">
          Developed With ❤️ BY Noor Ahmad Azimi
        </p>
      </div>
    </div>
  )
}
