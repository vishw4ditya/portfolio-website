import { DEFAULT_EXPERIENCES } from '../data/defaultData';
import {
  subscribeToCollection,
  createDocument,
  updateDocument,
  removeDocument,
} from './firestoreHelpers';

const COLLECTION = 'experiences';

export function subscribeToExperiences(onData, onError) {
  return subscribeToCollection(COLLECTION, DEFAULT_EXPERIENCES, onData, onError);
}

export async function createExperience(data, customId) {
  return createDocument(COLLECTION, data, customId);
}

export async function updateExperience(id, data) {
  return updateDocument(COLLECTION, id, data);
}

export async function deleteExperience(id) {
  return removeDocument(COLLECTION, id);
}
