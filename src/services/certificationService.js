import { DEFAULT_CERTIFICATIONS } from '../data/defaultData';
import {
  subscribeToCollection,
  createDocument,
  updateDocument,
  removeDocument,
} from './firestoreHelpers';

const COLLECTION = 'certifications';

export function subscribeToCertifications(onData, onError) {
  return subscribeToCollection(COLLECTION, DEFAULT_CERTIFICATIONS, onData, onError);
}

export async function createCertification(data, customId) {
  return createDocument(COLLECTION, data, customId);
}

export async function updateCertification(id, data) {
  return updateDocument(COLLECTION, id, data);
}

export async function deleteCertification(id) {
  return removeDocument(COLLECTION, id);
}
