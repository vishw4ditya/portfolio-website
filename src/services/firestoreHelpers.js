import {
  collection,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  where,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { db, isFirebaseConfigured, isDocumentPublished, sortByOrder } from './firebase';

/**
 * Subscribe to a single-document collection (e.g., profile or siteSettings).
 * Falls back to `fallbackData` when Firebase is not configured or the collection is empty.
 */
export function subscribeToSingleton(collectionName, docId, fallbackData, onData, onError) {
  if (!isFirebaseConfigured || !db) {
    onData(fallbackData);
    return () => {};
  }

  const docRef = doc(db, collectionName, docId);
  return onSnapshot(
    docRef,
    (snapshot) => {
      if (snapshot.exists()) {
        const data = { id: snapshot.id, ...snapshot.data() };
        onData(isDocumentPublished(data) ? data : fallbackData);
      } else {
        // Also check collection in case admin stored it with an auto-generated ID
        getDocs(collection(db, collectionName))
          .then((colSnap) => {
            if (!colSnap.empty) {
              const published = colSnap.docs
                .map((d) => ({ id: d.id, ...d.data() }))
                .find((item) => isDocumentPublished(item));
              onData(published || fallbackData);
            } else {
              onData(fallbackData);
            }
          })
          .catch(() => onData(fallbackData));
      }
    },
    (error) => {
      if (onError) onError(error);
      onData(fallbackData);
    }
  );
}

/**
 * Subscribe to a published Firestore collection in real time.
 * Automatically filters out unpublished items and sorts by `order` / `displayOrder`.
 * If Firestore is unconfigured or has 0 documents, falls back to `fallbackList`.
 */
export function subscribeToCollection(collectionName, fallbackList, onData, onError) {
  if (!isFirebaseConfigured || !db) {
    onData(sortByOrder(fallbackList));
    return () => {};
  }

  const publishedQuery = query(
    collection(db, collectionName),
    where('published', '==', true)
  );
  return onSnapshot(
    publishedQuery,
    (snapshot) => {
      const publishedItems = snapshot.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .filter((item) => isDocumentPublished(item));

      onData(sortByOrder(publishedItems));
    },
    (error) => {
      if (onError) onError(error);
      onData([]);
    }
  );
}

/**
 * Fetch a single document by ID from Firestore, with fallback lookup.
 */
export async function fetchDocumentById(collectionName, id, fallbackList = []) {
  const fallbackItem = fallbackList.find((item) => item.id === id) || null;

  if (!isFirebaseConfigured || !db) {
    return fallbackItem;
  }

  try {
    const snap = await getDoc(doc(db, collectionName, id));
    if (snap.exists()) {
      const data = { id: snap.id, ...snap.data() };
      return isDocumentPublished(data) ? data : null;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Generic write helpers for admin / service consumers.
 */
export async function createDocument(collectionName, data, customId = null) {
  if (!db) throw new Error('Firestore is not configured.');
  const payload = { ...data, createdAt: serverTimestamp(), updatedAt: serverTimestamp() };
  if (customId) {
    await setDoc(doc(db, collectionName, customId), payload, { merge: true });
    return customId;
  }
  const ref = await addDoc(collection(db, collectionName), payload);
  return ref.id;
}

export async function updateDocument(collectionName, id, data) {
  if (!db) throw new Error('Firestore is not configured.');
  await updateDoc(doc(db, collectionName, id), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

export async function removeDocument(collectionName, id) {
  if (!db) throw new Error('Firestore is not configured.');
  await deleteDoc(doc(db, collectionName, id));
}
