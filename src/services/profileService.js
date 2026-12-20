import { DEFAULT_PROFILE } from '../data/defaultData';
import { subscribeToSingleton, updateDocument, createDocument } from './firestoreHelpers';

const COLLECTION = 'profile';
const DOC_ID = 'main';

export function subscribeToProfile(onData, onError) {
  return subscribeToSingleton(COLLECTION, DOC_ID, DEFAULT_PROFILE, onData, onError);
}

export async function saveProfile(data) {
  return createDocument(COLLECTION, data, DOC_ID);
}

export async function updateProfile(data) {
  return updateDocument(COLLECTION, DOC_ID, data);
}
