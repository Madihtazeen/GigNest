// Firebase App Initialization & Core SDK Exports
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { initializeFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Uses Vite environment variables when set (.env / Vercel), with the gignest-5cb66 public web config as fallback
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyD0Fm_OpyIxbguAdXdScKh1QX9FBmAJ2wo',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'gignest-5cb66.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'gignest-5cb66',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'gignest-5cb66.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '29957400116',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:29957400116:web:cab0236f186fa11273cc61',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-Y75DVFMCD0'
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
// Auto-detect long polling prevents WebChannel offline stalls on restrictive networks/proxies
export const db = initializeFirestore(app, {
  experimentalAutoDetectLongPolling: true
});
export const storage = getStorage(app);
