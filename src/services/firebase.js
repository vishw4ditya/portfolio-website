import { initializeApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.projectId &&
    firebaseConfig.apiKey !== 'your_api_key' &&
    firebaseConfig.projectId !== 'your_project_id'
);

let app = null;
let db = null;
let storage = null;
let auth = null;

if (isFirebaseConfigured) {
  app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
  db = getFirestore(app);
  storage = getStorage(app);
  auth = getAuth(app);
}

export { app, db, storage, auth };

/**
 * Helper to determine if a Firestore document should be visible on the public site.
 * Supports both `isPublished` and `published` boolean flags; defaults to visible if omitted.
 */
export function isDocumentPublished(docData) {
  if (!docData) return false;
  if (docData.isPublished === false || docData.published === false) return false;
  if (docData.status === 'draft' || docData.status === 'unpublished') return false;
  return true;
}

/**
 * Sorts collection items by numeric `order` / `displayOrder` ascending.
 */
export function sortByOrder(items) {
  return [...items].sort((a, b) => {
    const orderA = Number(a.order ?? a.displayOrder ?? 999);
    const orderB = Number(b.order ?? b.displayOrder ?? 999);
    return orderA - orderB;
  });
}

/**
 * Uploads an image or PDF to Firebase Storage and returns its download URL.
 */
export async function uploadAssetToStorage(file, folder = 'portfolio') {
  if (!storage) {
    throw new Error('Firebase Storage is not configured.');
  }
  const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
  const storageRef = ref(storage, `${folder}/${safeName}`);
  const snapshot = await uploadBytes(storageRef, file);
  return getDownloadURL(snapshot.ref);
}
