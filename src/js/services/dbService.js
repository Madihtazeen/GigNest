// Cloud Firestore Database Service for GigNest
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  serverTimestamp
} from 'firebase/firestore';
import { db } from '../firebase.js';

// -------------------------
// Users & Profiles
// -------------------------
export async function createUserDocument(uid, data) {
  await setDoc(doc(db, 'users', uid), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  }, { merge: true });
}

export async function getUserDocument(uid) {
  const snap = await getDoc(doc(db, 'users', uid));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function updateUserDocument(uid, updates) {
  await setDoc(doc(db, 'users', uid), {
    ...updates,
    updatedAt: serverTimestamp()
  }, { merge: true });
}

export async function createStudentProfile(uid, profileData) {
  await setDoc(doc(db, 'studentProfiles', uid), {
    ...profileData,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  }, { merge: true });
}

export async function getStudentProfile(uid) {
  const snap = await getDoc(doc(db, 'studentProfiles', uid));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function updateStudentProfile(uid, updates) {
  await setDoc(doc(db, 'studentProfiles', uid), {
    ...updates,
    updatedAt: serverTimestamp()
  }, { merge: true });
}

export async function createEmployerProfile(uid, profileData) {
  await setDoc(doc(db, 'employerProfiles', uid), {
    ...profileData,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  }, { merge: true });
}

export async function getEmployerProfile(uid) {
  const snap = await getDoc(doc(db, 'employerProfiles', uid));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function updateEmployerProfile(uid, updates) {
  await setDoc(doc(db, 'employerProfiles', uid), {
    ...updates,
    updatedAt: serverTimestamp()
  }, { merge: true });
}

// -------------------------
// Job Listings
// -------------------------
export async function fetchAllJobs() {
  const q = query(collection(db, 'jobs'), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function createJobListing(employerId, jobData) {
  const docRef = await addDoc(collection(db, 'jobs'), {
    ...jobData,
    employerId,
    status: 'active',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
  return { id: docRef.id, ...jobData, employerId, status: 'active' };
}

export async function updateJobListing(jobId, updates) {
  await updateDoc(doc(db, 'jobs', jobId), {
    ...updates,
    updatedAt: serverTimestamp()
  });
}

export async function deleteJobListing(jobId) {
  await deleteDoc(doc(db, 'jobs', jobId));
}

// -------------------------
// Saved Jobs
// -------------------------
export async function getSavedJobsDoc(uid) {
  const snap = await getDoc(doc(db, 'savedJobs', uid));
  return snap.exists() ? (snap.data().jobIds || []) : [];
}

export async function saveUserSavedJobs(uid, jobIds) {
  await setDoc(doc(db, 'savedJobs', uid), {
    userId: uid,
    jobIds,
    updatedAt: serverTimestamp()
  }, { merge: true });
}

// -------------------------
// Applications
// -------------------------
export async function submitJobApplication(applicationData) {
  const appliedDate = new Date().toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });
  const lastUpdate = 'Submitted just now';
  const docRef = await addDoc(collection(db, 'applications'), {
    ...applicationData,
    status: 'Applied',
    appliedDate,
    lastUpdate,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
  return { id: docRef.id, ...applicationData, status: 'Applied', appliedDate, lastUpdate };
}

export async function fetchStudentApplications(studentId) {
  const q = query(collection(db, 'applications'), where('studentId', '==', studentId));
  const snap = await getDocs(q);
  return snap.docs
    .map(d => ({ id: d.id, ...d.data() }))
    .sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
}

export async function fetchEmployerApplications(employerId) {
  const q = query(collection(db, 'applications'), where('employerId', '==', employerId));
  const snap = await getDocs(q);
  return snap.docs
    .map(d => ({ id: d.id, ...d.data() }))
    .sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
}

export async function updateApplicationStatusInDb(appId, status) {
  await updateDoc(doc(db, 'applications', appId), {
    status,
    lastUpdate: 'Updated just now',
    updatedAt: serverTimestamp()
  });
}

// -------------------------
// Courses & Learning Progress
// -------------------------
export async function getCourseProgressDoc(uid) {
  const snap = await getDoc(doc(db, 'courseProgress', uid));
  return snap.exists() ? snap.data() : null;
}

export async function saveCourseProgressDoc(uid, coursesMap, verifiedSkills) {
  await setDoc(doc(db, 'courseProgress', uid), {
    userId: uid,
    coursesMap,
    verifiedSkills,
    updatedAt: serverTimestamp()
  }, { merge: true });
}

// -------------------------
// Messages & Conversations
// -------------------------
export async function fetchConversationsForUser(uid) {
  const q = query(collection(db, 'conversations'), where('participants', 'array-contains', uid));
  const snap = await getDocs(q);
  const convs = await Promise.all(
    snap.docs.map(async d => {
      const data = d.data();
      const msgsSnap = await getDocs(
        query(collection(db, 'conversations', d.id, 'messages'), orderBy('createdAt', 'asc'))
      );
      return {
        id: d.id,
        ...data,
        messages: msgsSnap.docs.map(m => ({ id: m.id, ...m.data() }))
      };
    })
  );
  return convs.sort((a, b) => (b.updatedAt?.seconds || 0) - (a.updatedAt?.seconds || 0));
}

export async function createOrFetchConversation({
  studentId,
  employerId,
  studentName,
  employerName,
  jobContext
}) {
  const convKey = [studentId, employerId].sort().join('_');
  const convRef = doc(db, 'conversations', convKey);
  const existing = await getDoc(convRef);
  if (!existing.exists()) {
    await setDoc(convRef, {
      participants: [studentId, employerId],
      studentId,
      employerId,
      studentName: studentName || 'Student',
      employerName: employerName || 'Employer',
      jobContext: jobContext || 'Gig Inquiry',
      lastTime: 'Just now',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
  }
  return convKey;
}

export async function sendMessageInDb(convId, { senderId, senderName, text }) {
  const timeLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const msgRef = await addDoc(collection(db, 'conversations', convId, 'messages'), {
    senderId,
    senderName,
    text,
    time: timeLabel,
    createdAt: serverTimestamp()
  });

  await setDoc(doc(db, 'conversations', convId), {
    lastTime: timeLabel,
    updatedAt: serverTimestamp()
  }, { merge: true });

  return { id: msgRef.id, senderId, senderName, text, time: timeLabel };
}
