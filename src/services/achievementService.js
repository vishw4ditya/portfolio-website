import { DEFAULT_ACHIEVEMENTS } from '../data/defaultData';
import {
  subscribeToCollection,
  createDocument,
  updateDocument,
  removeDocument,
} from './firestoreHelpers';

const COLLECTION = 'achievements';

export function subscribeToAchievements(onData, onError) {
  return subscribeToCollection(COLLECTION, DEFAULT_ACHIEVEMENTS, onData, onError);
}

export async function createAchievement(data, customId) {
  return createDocument(COLLECTION, data, customId);
}

export async function updateAchievement(id, data) {
  return updateDocument(COLLECTION, id, data);
}

export async function deleteAchievement(id) {
  return removeDocument(COLLECTION, id);
}
