# RESTU - Modern Restaurant (React + Vite)

A responsive, elegant single-page restaurant website built with React 18, Vite, and Tailwind (CDN) for ultra-fast setup.

## Features

- Modern layout with sections: Hero, About, Menu, Gallery, Testimonials, Contact, Footer
- Responsive navigation with mobile menu
- Tailwind CSS via CDN (no build step required for styles)
- Vite dev server for fast HMR
- Email/password demo auth and Social login (Google, Apple) via Firebase (CDN)
- Beautiful reservation form with local persistence

## Requirements

- Node.js >= 18

## Getting Started

```bash
# 1) Install dependencies
npm install

# 2) Start the dev server
npm run dev
# Vite will print a local URL (e.g., http://localhost:5173)

# 3) Build for production
npm run build

# 4) Preview the production build locally
npm run preview
```

## Project Structure

```
restu/
├─ index.html               # Entry HTML with Tailwind CDN
├─ vite.config.js           # Vite config with React plugin
├─ package.json             # Scripts and deps
├─ src/
│  ├─ main.jsx              # React entry
│  ├─ App.jsx               # App layout composing all sections
│  └─ components/
│     ├─ Navbar.jsx
│     ├─ Hero.jsx
│     ├─ About.jsx
│     ├─ Menu.jsx
│     ├─ Gallery.jsx
│     ├─ Testimonials.jsx
│     ├─ Contact.jsx
│     └─ Footer.jsx
```

## Customization

- Update brand name, colors, and content in `index.html` (Tailwind config script) and components in `src/components/`.
- Replace Unsplash image URLs in `Hero.jsx`, `About.jsx`, and `Gallery.jsx` with your own.

## Auth (Firebase) Setup

This project loads Firebase from the official CDN (no npm install needed) and expects Vite env vars.

1) Create a Web App in Firebase Console → Project settings → General → Your apps → Web app → copy config.

2) Create a `.env` file in the project root using the template `.env.example`:

```
VITE_FIREBASE_API_KEY=YOUR_API_KEY
VITE_FIREBASE_AUTH_DOMAIN=YOUR_PROJECT.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
VITE_FIREBASE_APP_ID=YOUR_APP_ID
VITE_FIREBASE_STORAGE_BUCKET=YOUR_PROJECT.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=YOUR_SENDER_ID
```

3) Enable providers in Firebase Console → Authentication → Sign-in method:
- Enable Google (and Apple if you have Apple Developer credentials).
- Authentication → Settings → Authorized domains: add `localhost` and your production domain.

4) Restart dev server after changing `.env`.

Implementation files:
- `src/lib/firebase.js` (CDN ESM loader and helpers)
- `src/components/Auth.jsx` (UI + handlers `onGoogle`, `onApple`)

## Reservation Form

- File: `src/components/Reservation.jsx`
- Persists bookings in `localStorage['bookings']` and shows toast feedback.
- Prefills user name/email if logged in.

## License

MIT
