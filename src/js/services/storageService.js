// Firebase Storage Service with File Type & Size Validation
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { storage } from '../firebase.js';

const FILE_RULES = {
  avatar: {
    allowedTypes: ['image/jpeg', 'image/png', 'image/webp'],
    maxBytes: 2 * 1024 * 1024, // 2 MB
    label: 'Profile photo (JPG, PNG, WebP up to 2 MB)'
  },
  resume: {
    allowedTypes: [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ],
    maxBytes: 5 * 1024 * 1024, // 5 MB
    label: 'Resume (PDF, DOC, DOCX up to 5 MB)'
  },
  portfolio: {
    allowedTypes: ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'],
    maxBytes: 5 * 1024 * 1024, // 5 MB
    label: 'Portfolio document (PDF, JPG, PNG, WebP up to 5 MB)'
  }
};

export function validateUploadFile(file, kind) {
  const rule = FILE_RULES[kind];
  if (!rule) throw new Error('Unsupported upload category.');
  if (!file) throw new Error('Please select a file to upload.');

  if (!rule.allowedTypes.includes(file.type)) {
    throw new Error(`Invalid file type. Allowed: ${rule.label}.`);
  }

  if (file.size > rule.maxBytes) {
    const maxMb = Math.round(rule.maxBytes / (1024 * 1024));
    throw new Error(`File is too large. Maximum allowed size is ${maxMb} MB.`);
  }
}

async function uploadUserFile(uid, folder, file, kind, onProgress = null) {
  validateUploadFile(file, kind);

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const storagePath = `users/${uid}/${folder}/${Date.now()}_${safeName}`;
  const storageRef = ref(storage, storagePath);

  return new Promise((resolve, reject) => {
    const uploadTask = uploadBytesResumable(storageRef, file, {
      contentType: file.type
    });

    uploadTask.on(
      'state_changed',
      snapshot => {
        if (onProgress && snapshot.totalBytes > 0) {
          const pct = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
          onProgress(pct);
        }
      },
      error => {
        if (error?.code === 'storage/unauthorized') {
          reject(new Error('Storage permission denied. Please check your Firebase Storage rules and sign in.'));
        } else {
          reject(new Error(error?.message || 'File upload failed. Please try again.'));
        }
      },
      async () => {
        try {
          const url = await getDownloadURL(uploadTask.snapshot.ref);
          resolve({ url, name: file.name, path: storagePath, size: file.size, type: file.type });
        } catch (err) {
          reject(err);
        }
      }
    );
  });
}

export function uploadProfilePhoto(uid, file, onProgress = null) {
  return uploadUserFile(uid, 'avatar', file, 'avatar', onProgress);
}

export function uploadResume(uid, file, onProgress = null) {
  return uploadUserFile(uid, 'resumes', file, 'resume', onProgress);
}

export function uploadPortfolioDocument(uid, file, onProgress = null) {
  return uploadUserFile(uid, 'portfolio', file, 'portfolio', onProgress);
}
