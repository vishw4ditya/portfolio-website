import { DEFAULT_SITE_SETTINGS } from '../data/defaultData';
import { subscribeToSingleton, createDocument, updateDocument } from './firestoreHelpers';

const COLLECTION = 'siteSettings';
const DOC_ID = 'main';

export function subscribeToSiteSettings(onData, onError) {
  return subscribeToSingleton(COLLECTION, DOC_ID, DEFAULT_SITE_SETTINGS, onData, onError);
}

export async function saveSiteSettings(data) {
  return createDocument(COLLECTION, data, DOC_ID);
}

export async function updateSiteSettings(data) {
  return updateDocument(COLLECTION, DOC_ID, data);
}
