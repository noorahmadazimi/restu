// Simple auth utilities using localStorage for demo/testing
// In a real app, replace with your auth provider calls.
import { signOutFirebase } from './firebase'

const STORAGE_KEY = 'user';

function emitAuthChange(user) {
  try {
    if (typeof window !== 'undefined') {
      const event = new CustomEvent('auth:change', { detail: user });
      window.dispatchEvent(event);
    }
  } catch {}
}

export function getCurrentUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

export function setCurrentUser(user) {
  try {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEY);
    emitAuthChange(user || null);
  } catch (e) {
    // ignore
  }
}

export function logout() {
  try { localStorage.setItem('auth:mode', 'login') } catch {}
  try { signOutFirebase() } catch {}
  setCurrentUser(null);
}
