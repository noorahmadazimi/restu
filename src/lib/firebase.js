function ensureConfig() {
  const missing = []
  for (const [k, v] of Object.entries(firebaseConfig)) {
    if (!v || String(v).trim() === '') missing.push(k)
  }
  if (missing.length) {
    const message = `Missing Firebase config: ${missing.join(', ')}. Create a .env with VITE_FIREBASE_* keys and restart dev server.`
    if (typeof window !== 'undefined') console.error(message)
    throw new Error(message)
  }
}
// Firebase initialization and auth helpers (CDN ESM version)
// This file loads Firebase modules directly from the official CDN so the app works
// even if the npm package cannot be installed due to network issues.
// When your network allows, you can revert to npm imports for tree-shaking.


const firebaseConfig = {
  apiKey: "AIzaSyAMct5UVB1FJzj1e9n-KVgyHpfMyO58tFE",
  authDomain: "restu-4a47e.firebaseapp.com",
  projectId: "restu-4a47e",
  storageBucket: "restu-4a47e.firebasestorage.app",
  messagingSenderId: "40014301652",
  appId: "1:40014301652:web:3563fe55abb102ce84ee41",
  measurementId: "G-P1X5Q8RK3B"
};
let app
let auth

// Lazy-load Firebase modules from CDN
async function loadFirebase() {
  const appMod = await import('https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js')
  const authMod = await import('https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js')
  return { appMod, authMod }
}

export function getFirebaseAuth() {
  throw new Error('getFirebaseAuth must be awaited via getFirebaseAuthAsync() in CDN mode')
}

export async function getFirebaseAuthAsync() {
  if (!app) {
    ensureConfig()
    const { appMod, authMod } = await loadFirebase()
    app = appMod.initializeApp(firebaseConfig)
    auth = authMod.getAuth(app)
    auth.useDeviceLanguage()
  }
  return auth
}

export function mapFirebaseUser(user) {
  if (!user) return null
  const displayName = user.displayName || user.email?.split('@')[0] || 'User'
  return {
    id: user.uid,
    name: displayName,
    email: user.email || '',
    photoURL: user.photoURL || `https://api.dicebear.com/8.x/initials/svg?seed=${encodeURIComponent(displayName)}&backgroundType=gradientLinear`,
  }
}

export async function signInWithGoogle() {
  const { authMod } = await loadFirebase()
  const auth = await getFirebaseAuthAsync()
  const provider = new authMod.GoogleAuthProvider()
  const result = await authMod.signInWithPopup(auth, provider)
  return mapFirebaseUser(result.user)
}

export async function signInWithApple() {
  const { authMod } = await loadFirebase()
  const auth = await getFirebaseAuthAsync()
  const provider = new authMod.OAuthProvider('apple.com')
  try {
    const result = await authMod.signInWithPopup(auth, provider)
    return mapFirebaseUser(result.user)
  } catch (e) {
    // fallback to redirect if popup blocked or unsupported
    if (
      e?.code === 'auth/popup-blocked' ||
      e?.code === 'auth/operation-not-supported-in-this-environment'
    ) {
      await authMod.signInWithRedirect(auth, provider)
      return null
    }
    throw e
  }
}

export async function handleRedirectResultIfAny() {
  const { authMod } = await loadFirebase()
  const auth = await getFirebaseAuthAsync()
  const result = await authMod.getRedirectResult(auth)
  if (result?.user) {
    return mapFirebaseUser(result.user)
  }
  return null
}

export async function signOutFirebase() {
  const { authMod } = await loadFirebase()
  const auth = await getFirebaseAuthAsync()
  await authMod.signOut(auth)
}
