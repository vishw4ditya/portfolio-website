import { DEFAULT_PROJECTS } from '../data/defaultData';
import {
  subscribeToCollection,
  fetchDocumentById,
  createDocument,
  updateDocument,
  removeDocument,
} from './firestoreHelpers';

const COLLECTION = 'projects';

export function subscribeToProjects(onData, onError) {
  return subscribeToCollection(COLLECTION, DEFAULT_PROJECTS, onData, onError);
}

export async function getProjectById(id) {
  return fetchDocumentById(COLLECTION, id, DEFAULT_PROJECTS);
}

export async function createProject(data, customId) {
  return createDocument(COLLECTION, data, customId);
}

export async function updateProject(id, data) {
  return updateDocument(COLLECTION, id, data);
}

export async function deleteProject(id) {
  return removeDocument(COLLECTION, id);
}
