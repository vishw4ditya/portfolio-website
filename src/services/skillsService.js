import { DEFAULT_SKILLS } from '../data/defaultData';
import {
  subscribeToCollection,
  createDocument,
  updateDocument,
  removeDocument,
} from './firestoreHelpers';

const COLLECTION = 'skills';

export function subscribeToSkills(onData, onError) {
  return subscribeToCollection(COLLECTION, DEFAULT_SKILLS, onData, onError);
}

export async function createSkillCategory(data, customId) {
  return createDocument(COLLECTION, data, customId);
}

export async function updateSkillCategory(id, data) {
  return updateDocument(COLLECTION, id, data);
}

export async function deleteSkillCategory(id) {
  return removeDocument(COLLECTION, id);
}
