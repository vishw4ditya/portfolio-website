import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';

const COLLECTION = 'contactMessages';

/**
 * Validates and submits a contact message to Firestore.
 * When Firebase is not configured in local preview mode, simulates a clean submission
 * or informs the caller so the UI remains testable without exposing credentials.
 */
export async function submitContactMessage({ name, email, subject, message }) {
  const trimmed = {
    name: (name || '').trim(),
    email: (email || '').trim(),
    subject: (subject || '').trim(),
    message: (message || '').trim(),
  };

  if (!trimmed.name || trimmed.name.length < 2) {
    throw new Error('Please enter your name (at least 2 characters).');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed.email)) {
    throw new Error('Please enter a valid email address.');
  }
  if (!trimmed.subject || trimmed.subject.length < 3) {
    throw new Error('Please enter a subject (at least 3 characters).');
  }
  if (!trimmed.message || trimmed.message.length < 10) {
    throw new Error('Please enter a message (at least 10 characters).');
  }

  if (!isFirebaseConfigured || !db) {
    // Graceful fallback when running without .env Firebase credentials
    return {
      id: `local-${Date.now()}`,
      mode: 'demo',
      ...trimmed,
    };
  }

  const docRef = await addDoc(collection(db, COLLECTION), {
    ...trimmed,
    status: 'unread',
    createdAt: serverTimestamp(),
  });

  return {
    id: docRef.id,
    mode: 'firebase',
    ...trimmed,
  };
}
