import { DEFAULT_SOCIAL_LINKS } from '../data/defaultData';
import {
  subscribeToCollection,
  createDocument,
  updateDocument,
  removeDocument,
} from './firestoreHelpers';

const COLLECTION = 'socialLinks';

export function subscribeToSocialLinks(onData, onError) {
  return subscribeToCollection(COLLECTION, DEFAULT_SOCIAL_LINKS, onData, onError);
}

export async function createSocialLink(data, customId) {
  return createDocument(COLLECTION, data, customId);
}

export async function updateSocialLink(id, data) {
  return updateDocument(COLLECTION, id, data);
}

export async function deleteSocialLink(id) {
  return removeDocument(COLLECTION, id);
}
