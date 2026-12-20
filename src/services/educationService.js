import { DEFAULT_EDUCATION } from '../data/defaultData';
import {
  subscribeToCollection,
  createDocument,
  updateDocument,
  removeDocument,
} from './firestoreHelpers';

const COLLECTION = 'education';

export function subscribeToEducation(onData, onError) {
  return subscribeToCollection(COLLECTION, DEFAULT_EDUCATION, onData, onError);
}

export async function createEducation(data, customId) {
  return createDocument(COLLECTION, data, customId);
}

export async function updateEducation(id, data) {
  return updateDocument(COLLECTION, id, data);
}

export async function deleteEducation(id) {
  return removeDocument(COLLECTION, id);
}
