// Firebase Authentication Service (Fast, Resilient Login & Registration)
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  onAuthStateChanged
} from 'firebase/auth';
import { auth } from '../firebase.js';
import {
  createUserDocument,
  getUserDocument,
  createStudentProfile,
  createEmployerProfile
} from './dbService.js';

const ROLE_CACHE_KEY = 'gignest_uid_meta_v1';

function cacheUserMeta(uid, meta) {
  try {
    const existing = JSON.parse(localStorage.getItem(ROLE_CACHE_KEY) || '{}');
    existing[uid] = { ...(existing[uid] || {}), ...meta };
    localStorage.setItem(ROLE_CACHE_KEY, JSON.stringify(existing));
  } catch (_) {}
}

export function getCachedUserMeta(uid) {
  try {
    const existing = JSON.parse(localStorage.getItem(ROLE_CACHE_KEY) || '{}');
    return existing[uid] || null;
  } catch (_) {
    return null;
  }
}

function withTimeout(promise, ms = 2500) {
  return Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error('firestore-timeout')), ms))
  ]);
}

export function mapAuthError(error) {
  const code = error?.code || '';
  const msg = (error?.message || '').toLowerCase();

  if (msg.includes('offline')) {
    return 'Database connection is currently offline, but your account sign-in can proceed. Please check Firestore setup or your connection.';
  }

  switch (code) {
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Please log in instead.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/weak-password':
      return 'Password is too weak. Please use at least 6 characters.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Invalid email or password. Please check your credentials and try again.';
    case 'auth/too-many-requests':
      return 'Too many failed attempts. Please wait a few minutes and try again.';
    case 'auth/network-request-failed':
      return 'Network error. Please check your internet connection.';
    case 'auth/operation-not-allowed':
    case 'auth/configuration-not-found':
      return 'Firebase Authentication is not enabled yet. Enable Email/Password in Firebase Console → Authentication.';
    default:
      return error?.message || 'Authentication failed. Please try again.';
  }
}

export async function registerUser({ name, email, password, role = 'student', organization = '' }) {
  const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
  const cleanName = name.trim();
  const cleanEmail = email.trim().toLowerCase();
  const orgName = organization.trim();

  await updateProfile(cred.user, { displayName: cleanName });

  // Cache metadata locally so login/navigation works instantaneously even if Firestore is offline
  cacheUserMeta(cred.user.uid, {
    name: cleanName,
    email: cleanEmail,
    role,
    organization: orgName
  });

  // Persist user & profile to Firestore without blocking/failing registration if Firestore is slow or offline
  try {
    await withTimeout(
      (async () => {
        await createUserDocument(cred.user.uid, {
          uid: cred.user.uid,
          name: cleanName,
          email: cleanEmail,
          role
        });

        if (role === 'employer') {
          await createEmployerProfile(cred.user.uid, {
            uid: cred.user.uid,
            contactName: cleanName,
            companyName: orgName || `${cleanName}'s Studio`,
            title: 'Hiring Lead',
            email: cleanEmail,
            website: '',
            description: 'Connecting with talented college students for flexible gigs and internships.',
            location: 'Remote, India',
            verified: true
          });
        } else {
          await createStudentProfile(cred.user.uid, {
            uid: cred.user.uid,
            name: cleanName,
            email: cleanEmail,
            title: 'College Student & Freelancer',
            university: orgName || 'Indian College / University',
            location: 'India',
            bio: 'Motivated student building practical skills and proof-of-work projects on GigNest.',
            availability: '10–15 hrs / week (Flexible)',
            hourlyRate: '₹400 / hr',
            avatarUrl: '',
            resumeUrl: '',
            resumeName: '',
            verifiedSkills: [],
            portfolioProjects: [],
            reviews: []
          });
        }
      })(),
      3000
    );
  } catch (err) {
    console.warn('Firestore profile sync deferred (client offline or database not yet created):', err?.message || err);
  }

  return { user: cred.user, role };
}

export async function loginUser(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
  const cached = getCachedUserMeta(cred.user.uid);
  let role = cached?.role || 'student';
  let userDoc = null;

  // Quick non-blocking Firestore role lookup (never fail login if Firestore is offline)
  try {
    userDoc = await withTimeout(getUserDocument(cred.user.uid), 2000);
    if (userDoc?.role) {
      role = userDoc.role;
      cacheUserMeta(cred.user.uid, { role, name: userDoc.name, email: userDoc.email });
    }
  } catch (err) {
    console.warn('Using fast cached/default role during login (Firestore unreachable/offline):', err?.message || err);
  }

  return { user: cred.user, role, userDoc };
}

export async function logoutUser() {
  await signOut(auth);
}

export async function resetUserPassword(email) {
  await sendPasswordResetEmail(auth, email.trim());
}

export function subscribeToAuth(callback) {
  return onAuthStateChanged(auth, callback);
}
